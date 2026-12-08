# Growing Landing - Лабораторная работа №12 (методы массивов, 15 заданий)

Продолжение ЛР11 (`lab-11-events`). Код ЛР8-ЛР11 сохранён, задания ЛР12 - в конце `js/script.js`.

Раздел «Мои проекты» (`#projects`) строится из массива `projects` (12 объектов):

```
click .category / change #tech / change #sort / click #show-more
        → меняют состояние (category, technology, sortBy, limit)
        → updateProjects():
            filterProjects → filterByTechnology → sortProjects
            → renderProjects (slice + createProjectCard) → updateCounter → updateEmptyState
```

Изменения: `index.html` (новая разметка портфолио без карточек и без поиска), `css/styles.css` (блок ЛР12 в конце),
`js/script.js`, `images/projects/*.svg` (12 локальных превью).
Без innerHTML, Rest-параметров и поиска по тексту. Проверка: открыть `index.html`, F12 → Console.
