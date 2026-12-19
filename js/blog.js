import { base, requestJSON } from "./api.js";

const list = document.querySelector("#blog-list");
const search = document.querySelector("#blog-search");
const author = document.querySelector("#blog-author");
const more = document.querySelector("#blog-more");
const retry = document.querySelector("#blog-retry");
const status = document.querySelector("#blog-status");
const pageSize = 6;
let posts = [];
let users = [];
let loading = false;
let limit = pageSize;

function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}

function addComments(card, id) {
    const button = element("button", "Читать подробнее");
    const panel = element("div", "");
    panel.className = "comments";
    panel.setAttribute("aria-live", "polite");
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    let loaded = false;
    button.addEventListener("click", async () => {
        if (button.disabled) return;
        panel.hidden = loaded && !panel.hidden;
        button.setAttribute("aria-expanded", String(!panel.hidden));
        button.textContent = panel.hidden ? "Читать подробнее" : "Скрыть комментарии";
        if (loaded) return;

        button.disabled = true;
        panel.textContent = "Загрузка комментариев…";
        try {
            const comments = await requestJSON(base + "/posts/" + id + "/comments");
            panel.textContent = comments.length ? "Комментарии · " + comments.length : "Комментариев пока нет";
            for (const comment of comments) {
                panel.append(element("h4", comment.name), element("p", comment.body));
            }
            loaded = true;
        } catch (error) {
            panel.textContent = "Не удалось загрузить комментарии: " + error.message;
            button.textContent = "Повторить";
        } finally {
            button.disabled = false;
        }
    });
    card.append(button, panel);
}

function createBlogCard(post) {
    const card = document.createElement("article");
    const user = users.find(user => user.id === post.userId);
    card.append(element("span", user?.name ?? "Неизвестный автор"),
        element("h3", post.title), element("p", post.body));
    addComments(card, post.id);
    return card;
}

function render(append = false) {
    const query = search.value.trim().toLowerCase();
    const filtered = posts.filter(post => post.title.toLowerCase().includes(query)
        && (!author.value || post.userId === Number(author.value)));
    if (!append) list.replaceChildren();
    for (const post of filtered.slice(list.childElementCount, limit)) {
        list.append(createBlogCard(post));
    }
    more.hidden = filtered.length <= limit;
    status.hidden = filtered.length > 0;
    status.textContent = filtered.length ? "" : posts.length ? "Ничего не найдено" : "Публикаций пока нет";
}

function reset() {
    limit = pageSize;
    render();
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    retry.hidden = more.hidden = true;
    search.disabled = author.disabled = true;
    list.replaceChildren();
    status.hidden = false;
    status.textContent = "Загрузка публикаций…";
    try {
        [posts, users] = await Promise.all([
            requestJSON(base + "/posts"),
            requestJSON(base + "/users")
        ]);
        author.replaceChildren(new Option("Все авторы", ""));
        for (const user of users) author.add(new Option(user.name, user.id));
        search.disabled = author.disabled = false;
        reset();
    } catch (error) {
        status.textContent = "Не удалось загрузить блог: " + error.message;
        retry.hidden = false;
    } finally {
        loading = false;
    }
}

retry.addEventListener("click", loadBlog);
search.addEventListener("input", reset);
author.addEventListener("change", reset);
more.addEventListener("click", () => {
    limit += pageSize;
    render(true);
});
