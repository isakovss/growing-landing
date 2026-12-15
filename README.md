# Growing Landing - Лабораторная работа №14

Учебный сайт-портфолио веб-разработчика (HTML, CSS, Vanilla JavaScript).
Тема ЛР14: JSON, LocalStorage и SessionStorage, таймеры, Debounce, Promise и async/await.
Продолжение ЛР13: поиск, фильтры, сортировка, форма с валидацией и маской телефона сохранены.

## Запуск

1. Скачать репозиторий: `git clone https://github.com/isakovss/growing-landing.git` (или Code → Download ZIP).
2. Открыть `index.html` в браузере. Сервер и установка пакетов не нужны.
3. F12 → Console: там выводятся проверки по заданиям.

## Что добавлено в ЛР14

**Сохранение состояния (localStorage)**
- `theme` - тема `"dark"` / `"light"`, восстанавливается при загрузке вместе с иконкой и `aria-pressed`;
- `filters` - объект `{category, technology, sortBy}` в JSON, восстанавливается активная кнопка и оба select;
- `draft` - текст сообщения формы, восстанавливается вместе со счётчиком; удаляется только после успешной отправки;
- `favorites` - массив id избранных проектов, например `[5,7]`;
- `readJSON(key, fallback)` читает JSON через `??` и `try/catch` (испорченный JSON не ломает сайт).

**SessionStorage**: в подвале счётчик «Загрузок в этой вкладке» - растёт при F5, в новой вкладке снова 1.

**Избранное**: сердечко ♡/♥ на каждой карточке, кнопка «Избранное (N)» включает режим «только избранное».
Работает вместе с поиском, категорией, технологией, сортировкой, счётчиком, Empty State и Show More.

**Таймеры**
- отзывы меняются сами каждые 5 секунд (`setInterval(nextSlide, 5000)`), при наведении пауза;
- `startSlider()` не создаёт второй интервал, если `intervalId !== null`;
- поиск через `debounce(fn, 300)`: при быстром вводе один рендер, очистка поля - сразу.

**Асинхронная форма**
- `sendForm(success)` возвращает Promise и отвечает через 2 секунды (сервера нет, это имитация);
- submit: 6 проверок ЛР13 → FormData → `setState("loading")` → `await sendForm()` → Success или Error;
- Loading: спиннер, кнопка и поля заблокированы; Success: форма очищена, черновик удалён; Error: данные остались;
- для проверки в консоли: `testResult = true` или `testResult = false` (по умолчанию случайно, 70% успех).

**Задание 2 (методы localStorage)**: отдельная страница `storage-test/index.html` на своём origin:

```
cd storage-test
python3 -m http.server 5501     # открыть http://localhost:5501
```

Там проверены `setItem`, `getItem`, `removeItem`, `key`, `length` и `clear()`. У сайта другой origin,
поэтому `clear()` не стирает его настройки.

## Что было в ЛР13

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
css/styles.css    стили (блоки ЛР13 и ЛР14 в конце файла)
js/script.js      скрипты (блок ЛР14 в конце файла)
storage-test/     отдельная тестовая страница localStorage (задание 2)
images/           картинки проектов и анимация
```

Без библиотек, innerHTML, Fetch API, ES Modules и реального сервера.
В форме используйте только тестовые данные.
