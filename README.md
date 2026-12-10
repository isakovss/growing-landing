# Growing Landing - Лабораторная работа №13

Учебный сайт-портфолио веб-разработчика (HTML, CSS, Vanilla JavaScript).
Тема ЛР13: формы, RegExp, валидация, поиск. Git и GitHub.
Продолжение ЛР12: фильтры, сортировка, счётчик и «Показать ещё» сохранены.

## Запуск

1. Скачать репозиторий: `git clone https://github.com/isakovss/growing-landing.git` (или Code → Download ZIP).
2. Открыть `index.html` в браузере. Сервер и установка пакетов не нужны.
3. F12 → Console: там выводятся проверки по заданиям.

## Что добавлено в ЛР13

**Поиск по проектам** (раздел «Портфолио»)
- поле `#project-search` и кнопка «Очистить»;
- `searchProjects(projects, query)` ищет по `title`, `description` и `technologies` без учёта регистра и пробелов по краям;
- поиск работает вместе с категорией, технологией, сортировкой, счётчиком, Empty State и Show More:

```
input #project-search / click .category / change #tech / change #sort
    → query, category, technology, sortBy, limit = 4
    → updateProjects():
        searchProjects → filterProjects → filterByTechnology → sortProjects
        → renderProjects → updateCounter → updateEmptyState
```

**Форма обратной связи** (раздел «Контакты»)
- 6 полей: имя, email, телефон, услуга, сообщение, согласие; `novalidate`, свои ошибки под каждым полем;
- проверка через RegExp: имя (буквы, пробел, дефис, 2-50 символов), email, телефон `+996` и 9 цифр;
- маска телефона: `700123456` → `+996 (700) 123-456`, вставка полного номера, Backspace, очистка;
- счётчик сообщения `0 / 500`, сообщение 10-500 символов;
- `submit`: все ошибки видны сразу; при успехе `FormData` → `Object.fromEntries()` → подтверждение → `reset()`.
  Данные никуда не отправляются (сервера нет).

**Связь услуг с формой**
- кнопка «Заказать» в карточке услуги выбирает услугу в форме (`dataset`), прокручивает к форме и ставит фокус на имя.

## Структура

```
index.html        главная страница
about.html        страница «Обо мне»
css/styles.css    стили (блоки ЛР13 в конце файла)
js/script.js      скрипты (блок ЛР13 в конце файла)
images/           картинки проектов и анимация
```

Без библиотек, innerHTML, таймеров, Storage, Promise и Fetch.
В форме используйте только тестовые данные.
