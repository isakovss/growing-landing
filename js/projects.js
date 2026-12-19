import { readJSON } from "./storage.js";

let projects = [];
const categoryNames = { landing: "Лендинг", shop: "Магазин", app: "Приложение" };

let favorites = readJSON("favorites", []);
let onlyFavorites = false;

const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countText = document.querySelector("#count");
const projectsList = document.querySelector("#projects-list");
const emptyState = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more");
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("portfolio-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "Превью проекта " + project.title;
    image.classList.add("portfolio-image");

    const body = document.createElement("div");
    body.classList.add("portfolio-body");

    const categoryLabel = document.createElement("span");
    categoryLabel.classList.add("portfolio-category");
    categoryLabel.textContent = categoryNames[project.category];

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("tech-tags");
    project.technologies.forEach((technology) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = technology;
        tags.appendChild(tag);
    });

    const meta = document.createElement("div");
    meta.classList.add("portfolio-meta");
    const rating = document.createElement("span");
    rating.classList.add("portfolio-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг " + project.rating + " из 5");
    const year = document.createElement("span");
    year.classList.add("portfolio-year");
    year.textContent = project.year;
    meta.appendChild(rating);
    meta.appendChild(year);

    body.appendChild(categoryLabel);
    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(meta);
    card.appendChild(image);
    card.appendChild(body);

    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    card.appendChild(heart);
    return card;
}
function renderProjects(projects, limit = 4) {
    projectsList.textContent = "";
    projects.slice(0, limit).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";

function filterProjects(projects, category = "all") {
    if (category === "all") {
        return projects;
    }
    return projects.filter((project) => project.category === category);
}
categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        categoryButtons.forEach((otherButton) => otherButton.classList.remove("active"));
        button.classList.add("active");
        category = button.dataset.category;
        limit = 4;
        saveFilters();
        updateProjects();
    });
});

function filterByTechnology(projects, technology = "all") {
    if (technology === "all") {
        return projects;
    }
    return projects.filter((project) => project.technologies.includes(technology));
}
techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

function sortProjects(projects, sortBy = "default") {
    const sorted = [...projects];
    if (sortBy === "title-asc") {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
        sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
}
sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countText.textContent = "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}
function showMore() {
    limit = limit + 4;
    updateProjects();
}
showMoreBtn.addEventListener("click", showMore);

function updateEmptyState(projects) {
    emptyState.classList.toggle("hidden", projects.length !== 0);
    showMoreBtn.classList.toggle("hidden", limit >= projects.length);
}

function updateProjects() {
    const found = searchProjects(projects, query);
    const byCategory = filterProjects(found, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const byFavorites = filterFavorites(byTechnology);
    const sorted = sortProjects(byFavorites, sortBy);
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");

function searchProjects(projects, query = "") {
    query = query.trim().toLowerCase();
    return projects.filter((project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}
searchClear.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
    searchInput.focus();
});
function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}
const allowedCategories = [...categoryButtons].map((button) => button.dataset.category);
const allowedTech = [...techSelect.options].map((option) => option.value);
const allowedSort = [...sortSelect.options].map((option) => option.value);

const savedFilters = readJSON("filters", {});
if (allowedCategories.includes(savedFilters.category)) category = savedFilters.category;
if (allowedTech.includes(savedFilters.technology)) technology = savedFilters.technology;
if (allowedSort.includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;
categoryButtons.forEach((button) => button.classList.toggle("active", button.dataset.category === category));
techSelect.value = technology;
sortSelect.value = sortBy;
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoritesButton();
    updateProjects();
}

const favoritesBtn = document.querySelector("#favorites-toggle");
function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((project) => favorites.includes(project.id))
        : items;
}
function updateFavoritesButton() {
    favoritesBtn.textContent = (onlyFavorites ? "♥" : "♡") + " Избранное (" + favorites.length + ")";
    favoritesBtn.classList.toggle("active", onlyFavorites);
    favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
}
favoritesBtn.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    updateFavoritesButton();
    updateProjects();
});
updateFavoritesButton();
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}
let renderCount = 0;
const delayedUpdate = debounce(() => {
    renderCount++;
    updateProjects();
}, 300);
searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    if (query === "") {
        updateProjects();
    } else {
        delayedUpdate();
    }
});

export function setProjects(items) {
    projects = items;
    document.querySelector("#stat-projects").textContent = projects.length;
    limit = 4;
    updateProjects();
}
