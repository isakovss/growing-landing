import { initProfile } from "./profile.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";
import { loadBlog } from "./blog.js";

const sections = { projects: setProjects, services: setServices, reviews: setReviews };
let loading = false;

function showState(id, message, error = false) {
    const status = document.querySelector("#" + id + "-status");
    status.textContent = message;
    status.hidden = !message;
    document.querySelector("#" + id + "-content").hidden = Boolean(message);
    document.querySelector("#" + id + "-retry").hidden = !error;
}

async function reload() {
    if (loading) return;
    loading = true;
    const ids = Object.keys(sections);
    for (const id of ids) showState(id, "Загрузка…");
    try {
        const data = await Promise.all(ids.map(id => loadJSON(id + ".json")));
        ids.forEach((id, index) => {
            const items = data[index];
            sections[id](items);
            showState(id, items.length ? "" : "Пока нет данных");
        });
    } catch (error) {
        for (const id of ids) showState(id, "Ошибка загрузки: " + error.message, true);
    } finally {
        loading = false;
    }
}

initTheme();
initFAQ();
initForm();
initProfile();
document.querySelectorAll(".local-retry").forEach(button => button.addEventListener("click", reload));
reload();
loadBlog();
