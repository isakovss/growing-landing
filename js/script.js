console.log("Growing Landing: JavaScript подключён");

// ===== ЛАБОРАТОРНАЯ №8. Объекты и типы данных =====

// Задание 1: проверка блоков
console.log("Задание 1:",
    document.querySelector(".hero") !== null,
    document.querySelector("#about") !== null,
    document.querySelector("#statistics") !== null,
    document.querySelector("#contact") !== null);

// Задание 2: объект developer
const developer = {
    name: "Максат",
    position: "Frontend Developer",
    age: 19,
    projectCount: 2,
    monthsLearning: 4,
    isAvailable: true
};
console.log("Задание 2: имя —", developer.name, "| профессия —", developer.position);

// Задание 3: typeof
console.log("Задание 3: typeof name =", typeof developer.name);
console.log("typeof age =", typeof developer.age);
console.log("typeof projectCount =", typeof developer.projectCount);
console.log("typeof isAvailable =", typeof developer.isAvailable);

// Задание 4: вложенный объект contacts
developer.contacts = {
    email: "vibecoder@gmail.com",
    phone: "+996 000 000 000",
    city: "Бишкек"
};
console.log("Задание 4: email —", developer.contacts.email);
console.log("Телефон —", developer.contacts.phone);
console.log("Город —", developer.contacts.city);

// Задание 5: квадратные скобки
// developer["name"] — то же, что developer.name; developer[name] без кавычек
// подставит значение переменной name, а такой переменной нет.
console.log("Задание 5:", developer["name"]);
console.log("Город через []:", developer["contacts"]["city"]);
const key = "position";
console.log("developer[key] при key = \"position\":", developer[key]);

const mmm = "name";
developer[mmm] = "Максат";

// Задание 6: изменение свойств (const не мешает менять свойства внутри объекта)
console.log("Задание 6: прежняя профессия —", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount = developer.projectCount + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log("Новая профессия —", developer.position);
console.log("projectCount —", developer.projectCount);
console.log("monthsLearning —", developer.monthsLearning);

// Задание 7: добавление свойств
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log("Задание 7: status —", developer.status);
console.log("telegram —", developer.contacts.telegram);

// Задание 8: оператор in
// "email" in developer — false: email лежит внутри вложенного contacts.
console.log('Задание 8: "name" in developer =', mmm in developer);
console.log('"portfolioUrl" in developer =', "portfolioUrl" in developer);
console.log('"contacts" in developer =', "contacts" in developer);
console.log('"email" in developer.contacts =', "email" in developer.contacts);

// Задание 9: undefined и null
// Ключи существуют, хотя значения «пустые»: undefined — не задано, null — пусто нарочно.
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('Задание 9: "middleName" in developer =', "middleName" in developer);
console.log("middleName === undefined:", developer.middleName === undefined);
console.log('"telegram" in developer.contacts =', "telegram" in developer.contacts);
console.log("telegram === null:", developer.contacts.telegram === null);

// Задание 10: delete убирает сам ключ, а null ключ оставляет
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log('Задание 10: "tempNote" in developer =', "tempNote" in developer);
console.log("tempNote:", developer.tempNote);

// Задание 11: имя в .hero
const nameElement = document.querySelector("#developer-name");
nameElement.textContent = developer.name;

// Задание 12: профессия в .hero
const positionElement = document.querySelector("#developer-position");
positionElement.textContent = developer.position;

// Задание 13: город и email в #about
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

// Задание 14: статистика
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

// Задание 15: статус доступности
const availabilityElement = document.querySelector("#developer-availability");
if (developer.isAvailable === true) {
    availabilityElement.textContent = "Открыт к новым проектам";
} else {
    availabilityElement.textContent = "Сейчас не принимаю проекты";
}

let testAvailable = false;
if (testAvailable === true) {
    console.log("Задание 15 (тест true): Открыт к новым проектам");
} else {
    console.log("Задание 15 (тест false): Сейчас не принимаю проекты");
}
console.log("Задание 15: на странице —", availabilityElement.textContent);



// ============================================================
// ЛАБОРАТОРНАЯ №9. Массивы и циклы JavaScript
// Продолжение лабы №8: объект developer сохранён, ничего не удалено.
// ============================================================

// ===== Задание 1: анализ Growing Landing =====
// Через JS уже выводятся: имя, профессия, город, email, статус, статистика (проекты, месяцы).
// Пока статичны: бейджи HTML/CSS/JavaScript в .pill-row, число навыков в #stat-skills.
// Блок услуг — #services-list. Объект developer найден выше (лаба №8).
// Ответ: да, const запрещает только присвоить developer новый объект, а свойство skills добавить можно.
console.log("Задание 1: #services-list найден:", document.querySelector("#services-list") !== null);

// ===== Задание 2: массив developer.skills =====
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log("Задание 2:", developer.skills);
// typeof [] даёт "object": массив в JavaScript — особый вид объекта.
console.log("typeof developer.skills =", typeof developer.skills, "| Array.isArray =", Array.isArray(developer.skills));

// ===== Задание 3: индексы =====
console.log("Задание 3: первый —", developer.skills[0]);                                  // HTML
console.log("третий —", developer.skills[2]);                                             // JavaScript
console.log("последний —", developer.skills[developer.skills.length - 1]);                // Figma
// skills[5] не пятый элемент: индексы начинаются с 0, пятый — это skills[4]; skills[5] даст undefined.
console.log("skills[5] =", developer.skills[5]);

// ===== Задание 4: изменяем элемент =====
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Задание 4: было —", oldSkill, "| стало —", developer.skills[2]);
// const не мешает менять элементы массива: меняется содержимое, а не сама переменная.
developer.skills[2] = "JavaScript"; // возвращаем для следующих заданий

// ===== Задание 5: length и статистика =====
const skillsCountElement = document.querySelector("#skills-count");
skillsCountElement.textContent = "Навыков: " + developer.skills.length;
console.log("Задание 5: length =", developer.skills.length);
// Последний индекс = length - 1, потому что счёт индексов идёт с нуля: при 5 элементах индексы 0..4.

// ===== Задание 6: push() =====
const newLength = developer.skills.push("React");
console.log("Задание 6: новая длина —", newLength, "| добавлен —", developer.skills[developer.skills.length - 1]);
// push() возвращает НОВУЮ ДЛИНУ массива, а не добавленный элемент.

// ===== Задание 7: pop() =====
const removedSkill = developer.skills.pop();
skillsCountElement.textContent = "Навыков: " + developer.skills.length;
console.log("Задание 7: удалён —", removedSkill, "| длина —", developer.skills.length);
// Для пустого массива pop() вернёт undefined.
console.log("[].pop() =", [].pop());

// ===== Задание 8: цикл for =====
console.log("Задание 8: цикл for");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}
// При i <= length цикл сделает лишний шаг: skills[5] = undefined, выведется "5 undefined".

// ===== Задание 9: while и for...of =====
console.log("Задание 9: цикл while");
let w = 0;
while (w < developer.skills.length) {
    console.log(developer.skills[w]);
    w++; // без этой строки w не меняется, условие всегда true — бесконечный цикл, вкладка зависнет
}
console.log("Задание 9: цикл for...of");
for (const skill of developer.skills) {
    console.log(skill);
}

// ===== Задание 10: навыки в DOM =====
// В ЛР10 цикл создания бейджей вынесен в функции createSkillTag() и renderSkills() (см. ниже).
// Заодно покажем число навыков в карточке статистики.
document.querySelector("#stat-skills").textContent = developer.skills.length;

// ===== Задание 11: массив developer.services =====
developer.services = [
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log("Задание 11:", developer.services[0].title, "| длина —", developer.services.length);
// developer.services.title — undefined: services это массив, у массива нет свойства title.
// title лежит внутри объекта-элемента, поэтому нужно сначала взять индекс: services[0].title.

// ===== Задание 12: подготовка контейнера =====
// В index.html у #services-list удалены три статичных article. Контейнер остался пустым.
// Если убрать id="services-list", querySelector("#services-list") вернёт null.
const servicesList = document.querySelector("#services-list");

// ===== Задание 14: четвёртая карточка через push() =====
// push() вызываем ДО цикла генерации (в задании 13), иначе карточки уже будут нарисованы без неё.
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log("Задание 14: длина services —", developer.services.length); // 4

// ===== Задание 13: создание карточек циклом =====
// В ЛР10 цикл создания карточек вынесен в функции createServiceCard() и renderServices() (см. ниже).

// ===== Задание 15: проверка и защита =====
// Цепочка ЛР9: developer → services → for → createElement → appendChild.
// В ЛР10 DOM обновляется повторным вызовом renderServices(developer.services) без перезагрузки страницы.



// ============================================================
// ЛАБОРАТОРНАЯ №10. Функции в JavaScript
// Продолжение лабы №9: объект developer и массивы skills/services сохранены.
// Без innerHTML и forEach: только createElement, classList.add, textContent, appendChild.
// ============================================================

// ===== Задание 1: Function Declaration без параметров =====
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello(); // объявили один раз — вызываем сколько угодно

// ===== Задание 2: параметр и аргумент =====
// name — параметр (имя в объявлении), "Айбек" и "Алина" — аргументы (значения при вызове).
function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

// ===== Задание 3: несколько параметров =====
// Аргументы попадают в параметры по порядку: 500 → price, 3 → quantity.
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log("Задание 3: calculateTotal(500, 3) =", total); // 1500

// ===== Задание 4: return для дальнейших вычислений =====
function calculateDiscount(price, percent) {
    const discount = price * percent / 100;
    return price - discount;
}
const finalPrice = calculateDiscount(1000, 15);
console.log("Задание 4: цена со скидкой =", finalPrice); // 850

// ===== Задание 5: console.log() против return =====
function printNumber() {
    console.log(10); // только показывает число в консоли
}
function returnNumber() {
    return 10; // отдаёт число наружу
}
const a = printNumber();
const b = returnNumber();
console.log("Задание 5: a =", a, "| b =", b); // a = undefined, b = 10
// Функция без return всегда возвращает undefined.

// ===== Задание 6: область видимости =====
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name; // info — локальная, developer — внешний (глобальный)
    return info;
}
console.log("Задание 6:", getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined — локальная переменная недоступна снаружи

// ===== Задание 7: Function Expression =====
const getProjectCount = function() {
    return developer.projectCount;
};
console.log("Задание 7: проектов —", getProjectCount());

// ===== Задание 8: Arrow Function =====
const getExperience = () => developer.monthsLearning; // неявный return
console.log("Задание 8: месяцев обучения —", getExperience());

// ===== Задание 9: сравнение трёх способов =====
console.log("Задание 9: вызов first() до объявления —", first()); // работает благодаря hoisting
// console.log(second()); // ReferenceError: Cannot access 'second' before initialization

function first() {
    return "JavaScript";
}
const second = function() {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log("Задание 9:", first(), second(), third());
// Function Declaration создаётся до выполнения кода (hoisting), поэтому её можно вызвать выше объявления.
// Функции в const — это значения переменных: до строки с const переменная не инициализирована.

// ===== Задание 10: массив как аргумент =====
function showSkills(skills) {
    console.log("Задание 10: навыки разработчика:");
    for (let i = 0; i < skills.length; i++) {
        console.log("- " + skills[i]);
    }
}
showSkills(developer.skills);

// ===== Задание 11: функция создаёт и возвращает один бейдж =====
function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-badge");
    tag.textContent = skill;
    return tag; // на страницу не добавляем — это делает renderSkills()
}

// ===== Задание 12: вывод всех навыков =====
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren(); // очищаем, чтобы повторный вызов не создавал дубликаты
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}

// ===== Задание 13: функция создаёт карточку услуги =====
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0"); // 01, 02, 03, 04

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Пять элементов — соседи внутри article, порядок как в исходной вёрстке.
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    // ЛР13, задание 14: кнопка «Заказать». Появляется, когда у услуги есть value (задаётся в блоке ЛР13).
    if (service.value) {
        const orderButton = document.createElement("button");
        orderButton.type = "button";
        orderButton.classList.add("service-order");
        orderButton.dataset.service = service.value; // data-service="landing" = option.value в форме
        orderButton.textContent = "Заказать";
        orderButton.addEventListener("click", () => orderService(orderButton.dataset.service));
        card.appendChild(orderButton);
    }
    return card;
}

// ===== Задание 14: вывод всех карточек =====
function renderServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

// ===== Задание 15: четвёртая услуга и проверка =====
// «Веб-приложения» уже добавлены push() в ЛР9 (задание 14), поэтому повторный push не нужен.
if (developer.services.length === 3) {
    developer.services.push({
        icon: "⚙",
        title: "Веб-приложения",
        description: "Разработка интерактивных веб-приложений."
    });
}

// Вспомогательная стрелочная функция: сколько элементов внутри контейнера.
const countChildren = (selector) => document.querySelector(selector).children.length;

renderSkills(developer.skills);
renderSkills(developer.skills); // повторный вызов — дубликатов нет
renderServices(developer.services);
console.log("Задание 15: бейджей —", countChildren("#skills-list"), "| карточек —", countChildren("#services-list"));

// Меняем данные в массиве и перерисовываем — без перезагрузки страницы.
developer.services[0].title = "Лендинги и сайты";
renderServices(developer.services);
console.log("Задание 15: после изменения —", developer.services[0].title, "| карточек —", countChildren("#services-list"));



// ============================================================
// ЛАБОРАТОРНАЯ №11. События и интерактивность в JavaScript
// Продолжение лабы №10: всё, что было выше, сохранено.
// Без innerHTML и onclick в HTML: только querySelector, addEventListener, classList, textContent.
// ============================================================

// ===== Задание 1: проверка исходной страницы =====
// Нужные блоки есть в index.html: кнопка темы в шапке, #faq и #reviews.
console.log("Задание 1:",
    document.querySelector(".theme-toggle") !== null,
    document.querySelector("#faq") !== null,
    document.querySelector("#reviews") !== null);

// ===== Задание 2: находим кнопку темы =====
const themeBtn = document.querySelector(".theme-toggle"); // themeBtn = «кнопка темы»
console.log("Задание 2:", themeBtn); // если бы селектор был неверный — здесь был бы null

// ===== Задания 3-4: реакция на click и переключение темы =====
// ЛР14, задание 3: прежний обработчик click заменён новым с localStorage (см. блок ЛР14 в конце файла),
// чтобы не было двух обработчиков: два toggle подряд вернули бы тему обратно.

// ===== Задание 5: иконка и aria-атрибуты =====
// Function Declaration поднимается (hoisting), поэтому обработчик выше может её вызывать.
function updateThemeButton() { // updateThemeButton = «обнови кнопку темы»
    const isDark = document.body.classList.contains("dark"); // isDark = «тёмная ли?» (true/false)
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark)); // "true" или "false"
}
updateThemeButton(); // выставляем правильное состояние сразу при загрузке

// ===== Задание 6: исследуем FAQ =====
const faqQuestions = document.querySelectorAll(".faq-question"); // faqQuestions = «вопросы FAQ» (3 кнопки)
console.log("Задание 6: найдено вопросов —", faqQuestions.length); // 3
for (const question of faqQuestions) { // question = «вопрос» (одна кнопка)
    console.log("-", question.firstChild.textContent.trim()); // firstChild — текст вопроса без значка +
}

// ===== Задание 7: HTML FAQ и доступность =====
// В index.html у каждой кнопки aria-controls="faq-answer-N", у ответа такой же id.
for (const question of faqQuestions) { // question = «вопрос»
    const answerId = question.getAttribute("aria-controls"); // answerId = «id ответа»
    console.log("Задание 7:", answerId, "→ ответ найден:", document.getElementById(answerId) !== null);
}

// ===== Задания 8–9: открываем ответ, остальные закрываем =====
const faqItems = document.querySelectorAll(".faq-item"); // faqItems = «пункты FAQ» (3 блока)
for (const question of faqQuestions) { // question = «вопрос»
    question.addEventListener("click", () => {
        const item = question.closest(".faq-item");          // item = «пункт»: родительский блок вопроса
        const wasOpen = item.classList.contains("active");   // wasOpen = «был открыт?»: запоминаем ДО закрытия

        for (const otherItem of faqItems) {                   // otherItem = «другой пункт»; задание 9: закрываем все
            setFaqState(otherItem, false);
        }
        setFaqState(item, !wasOpen);                          // был закрыт — откроем, был открыт — останется закрытым

        console.log("Задание 8:", question.getAttribute("aria-controls"), "открыт:", !wasOpen);
    });
}

// ===== Задание 10: значки и aria-expanded =====
// Объявлена после обработчиков: Function Declaration поднимается, а обработчики сработают только после клика.
function setFaqState(item, isOpen) { // setFaqState = «установи состояние вопроса», isOpen = «открыть?»
    const question = item.querySelector(".faq-question"); // question = «кнопка вопроса»
    const icon = item.querySelector(".faq-icon"); // icon = «значок» + / −
    item.classList.toggle("active", isOpen); // второй аргумент: true — добавить, false — убрать
    question.setAttribute("aria-expanded", String(isOpen));
    icon.textContent = isOpen ? "−" : "+";
}

// ===== Задание 11: массив отзывов =====
// Учебные отзывы, вымышленные — на странице подписаны как «Учебный отзыв».
const reviews = [ // reviews = «отзывы»
    { text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!", author: "Алина М.", rating: 5 },
    { text: "Тёмная тема и FAQ работают плавно, всё понятно с первого клика.", author: "Тимур К.", rating: 4 },
    { text: "Видно, как проект растёт от лабы к лабе. Хочется посмотреть, что будет дальше!", author: "Айгерим С.", rating: 5 }
];
let currentIndex = 0; // currentIndex = «номер текущего отзыва»
console.log("Задание 11:", reviews[currentIndex]);

// ===== Задание 12: функция renderSlide() =====
const reviewText = document.querySelector("#review-text"); // «текст отзыва»
const reviewAuthor = document.querySelector("#review-author"); // «автор отзыва»
const reviewStars = document.querySelector(".review-stars"); // «звёзды отзыва»
const reviewAvatar = document.querySelector(".review-avatar"); // «кружок с инициалами»
const reviewCounter = document.querySelector("#review-counter"); // «счётчик 01 / 03»

// "Алина М." → "АМ": первая буква имени + первая буква второго слова.
const getInitials = (author) => author[0] + author.split(" ")[1][0]; // getInitials = «получи инициалы»

function renderSlide() { // renderSlide = «нарисуй отзыв»
    const review = reviews[currentIndex]; // review = «один отзыв»
    reviewText.textContent = "«" + review.text + "»";
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = getInitials(review.author);
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка " + review.rating + " из 5");
    reviewCounter.textContent = String(currentIndex + 1).padStart(2, "0") + " / " +
        String(reviews.length).padStart(2, "0"); // 01 / 03
}

// ===== Задание 13: функция nextSlide() =====
function nextSlide() { // nextSlide = «следующий отзыв»
    currentIndex = (currentIndex + 1) % reviews.length; // 0 → 1 → 2 → 0
    renderSlide();
    console.log("Задание 13: currentIndex =", currentIndex);
}

// ===== Задание 14: функция prevSlide() =====
function prevSlide() { // prevSlide = «предыдущий отзыв»
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length; // 0 → 2 → 1 → 0, без -1
    renderSlide();
    console.log("Задание 14: currentIndex =", currentIndex);
}

// Проверка формул без кликов: считаем путь индексов на отдельной переменной.
let testIndex = 0; // testIndex = «тестовый номер»
let forwardPath = "0"; // forwardPath = «путь вперёд»
let backPath = "0"; // backPath = «путь назад»
for (let i = 0; i < reviews.length; i++) { // i = «номер шага»
    testIndex = (testIndex + 1) % reviews.length;
    forwardPath = forwardPath + " → " + testIndex;
}
for (let i = 0; i < reviews.length; i++) {
    testIndex = (testIndex - 1 + reviews.length) % reviews.length;
    backPath = backPath + " → " + testIndex;
}
console.log("Задание 13: вперёд", forwardPath); // 0 → 1 → 2 → 0
console.log("Задание 14: назад", backPath);     // 0 → 2 → 1 → 0

// ===== Задание 15: подключение и финальное тестирование =====
const prevBtn = document.querySelector(".slider-prev"); // prevBtn = «кнопка назад»
const nextBtn = document.querySelector(".slider-next"); // nextBtn = «кнопка вперёд»
prevBtn.addEventListener("click", prevSlide); // передаём саму функцию, без скобок
nextBtn.addEventListener("click", nextSlide);
renderSlide(); // один раз при загрузке — показываем первый отзыв
console.log("Задание 15: тема, FAQ и слайдер подключены. Отзыв", reviewCounter.textContent);



// ============================================================
// ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио
// Продолжение лабы №11: всё, что было выше, сохранено.
// Без innerHTML, Rest-параметров и поиска по тексту: карточки создаёт JavaScript из массива.
// ============================================================

// ===== Задание 1: массив проектов =====
// 12 объектов: по 4 лендинга, магазина и приложения. React есть только у приложений,
// поэтому «Лендинги» + React дадут пустой результат (проверка Empty State).
const projects = [ // projects = «проекты»
    { id: 1, title: "Creative Studio", description: "Лендинг дизайн-студии с крупной типографикой.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "images/projects/creative-studio.svg" },
    { id: 2, title: "Coffee House", description: "Одностраничный сайт кофейни с меню и картой.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2026, image: "images/projects/coffee-house.svg" },
    { id: 3, title: "Fitness Club", description: "Лендинг спортзала с тарифами и расписанием.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "images/projects/fitness-club.svg" },
    { id: 4, title: "Travel KG", description: "Туры по Кыргызстану: Иссык-Куль, Ала-Арча, Сон-Куль.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2023, image: "images/projects/travel-kg.svg" },
    { id: 5, title: "Asya Store", description: "Магазин одежды с корзиной и карточками товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "images/projects/asya-store.svg" },
    { id: 6, title: "Book Shop", description: "Книжный магазин с каталогом по жанрам.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/projects/book-shop.svg" },
    { id: 7, title: "Tech Market", description: "Магазин техники со сравнением товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2026, image: "images/projects/tech-market.svg" },
    { id: 8, title: "Flower Box", description: "Доставка цветов с выбором букета.", category: "shop", technologies: ["HTML", "CSS"], rating: 2, year: 2024, image: "images/projects/flower-box.svg" },
    { id: 9, title: "Task Tracker", description: "Список задач с приоритетами и сроками.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/projects/task-tracker.svg" },
    { id: 10, title: "Weather Now", description: "Прогноз погоды по городам.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/projects/weather-now.svg" },
    { id: 11, title: "Quiz Game", description: "Викторина с таймером и подсчётом очков.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 3, year: 2024, image: "images/projects/quiz-game.svg" },
    { id: 12, title: "Budget App", description: "Учёт доходов и расходов за месяц.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 1, year: 2023, image: "images/projects/budget-app.svg" }
];
console.log("Задание 1: проектов -", projects.length); // 12

// Подписи категорий для карточек: landing → «Лендинг».
const categoryNames = { landing: "Лендинг", shop: "Магазин", app: "Приложение" }; // categoryNames = «названия категорий»

// ЛР14, задание 7: избранное объявлено здесь, а не в блоке ЛР14, потому что карточки рисуются уже ниже
// (renderProjects в ЛР12). Если объявить let позже, будет ReferenceError (временная мёртвая зона).
// Функция readJSON() объявлена в блоке ЛР14 - Function Declaration поднимается (hoisting).
let favorites = readJSON("favorites", []); // favorites = «избранное»: храним только id проектов, например [1, 5]
let onlyFavorites = false;                 // onlyFavorites = «показывать только избранное»

// ===== Задание 2: HTML-структура =====
// Разметка раздела в index.html, карточек там нет. Находим элементы один раз.
const categoryButtons = document.querySelectorAll(".category"); // categoryButtons = «кнопки категорий» (4 шт.)
const techSelect = document.querySelector("#tech");           // techSelect = «список технологий»
const sortSelect = document.querySelector("#sort");           // sortSelect = «список сортировки»
const countText = document.querySelector("#count");           // countText = «счётчик»
const projectsList = document.querySelector("#projects-list"); // projectsList = «контейнер карточек»
const emptyState = document.querySelector("#empty-state");    // emptyState = «сообщение “ничего нет”»
const showMoreBtn = document.querySelector("#show-more");     // showMoreBtn = «кнопка “Показать ещё”»
console.log("Задание 2: кнопок -", categoryButtons.length, "| карточек в HTML -", projectsList.children.length); // 4 | 0

// ===== Задание 3: адаптивное оформление =====
// В css/styles.css (блок ЛР12): Grid для карточек, Flexbox для кнопок и тегов, .active, .hidden, медиазапросы.

// ===== Задание 4: названия проектов =====
const projectTitles = projects.map((project) => project.title); // map вернёт новый массив строк
console.log("Задание 4:", projectTitles);
console.log("Задание 4: длина -", projectTitles.length, "| совпадает с projects:", projectTitles.length === projects.length);

// ===== Задание 5: проект по ID =====
const findProjectById = (id) => projects.find((project) => project.id === id); // findProjectById = «найди проект по id»
const foundProject = findProjectById(5);   // foundProject = «найденный проект»
console.log("Задание 5: id 5 →", foundProject);
const missingProject = findProjectById(99); // missingProject = «отсутствующий проект»
console.log("Задание 5: id 99 →", missingProject); // undefined
// missingProject.title дал бы TypeError: у undefined нет свойств. Поэтому сначала проверяем результат.
if (missingProject) {
    console.log("Задание 5:", missingProject.title);
} else {
    console.log("Задание 5: проект с id 99 не найден, ошибки нет");
}

// ===== Задание 6: проверка технологии =====
const hasReact = projects.some((project) => project.technologies.includes("React")); // есть ли хоть один с React
const hasVue = projects.some((project) => project.technologies.includes("Vue"));     // Vue нет ни у кого
console.log("Задание 6: React -", hasReact, "| Vue -", hasVue); // true | false

// ===== Задание 7: создание карточки =====
function createProjectCard(project) { // createProjectCard = «создай карточку проекта»
    const card = document.createElement("article"); // card = «карточка»
    card.classList.add("portfolio-card");

    const image = document.createElement("img"); // image = «картинка»
    image.src = project.image;
    image.alt = "Превью проекта " + project.title;
    image.classList.add("portfolio-image");

    const body = document.createElement("div"); // body = «нижняя часть карточки»
    body.classList.add("portfolio-body");

    const categoryLabel = document.createElement("span"); // categoryLabel = «подпись категории»
    categoryLabel.classList.add("portfolio-category");
    categoryLabel.textContent = categoryNames[project.category];

    const title = document.createElement("h3"); // title = «заголовок»
    title.textContent = project.title;

    const description = document.createElement("p"); // description = «описание»
    description.textContent = project.description;

    const tags = document.createElement("div"); // tags = «теги технологий»
    tags.classList.add("tech-tags");
    project.technologies.forEach((technology) => { // technology = «одна технология»
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = technology;
        tags.appendChild(tag);
    });

    const meta = document.createElement("div"); // meta = «рейтинг и год»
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

    // Порядок: картинка, затем категория, название, описание, теги, рейтинг и год.
    body.appendChild(categoryLabel);
    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(meta);
    card.appendChild(image);
    card.appendChild(body);

    // ЛР14, задание 7: кнопка-сердечко. Хранится только id проекта, а не вся карточка.
    const isFavorite = favorites.includes(project.id); // isFavorite = «в избранном?»
    const heart = document.createElement("button");   // heart = «сердечко»
    heart.type = "button";                             // type=button: не отправляет форму
    heart.classList.add("favorite-btn");
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    card.appendChild(heart);
    return card; // возвращаем готовый DOM-элемент, на страницу его добавит renderProjects()
}
console.log("Задание 7:", createProjectCard(projects[0]).tagName, "| тегов -",
    createProjectCard(projects[0]).querySelectorAll(".tech-tag").length); // ARTICLE | 2

// ===== Задание 8: динамический вывод =====
// Параметры projects и limit внутри функции - это то, что передали при вызове, а не глобальные переменные.
function renderProjects(projects, limit = 4) { // renderProjects = «выведи проекты»
    projectsList.textContent = ""; // очищаем контейнер, иначе карточки задвоятся
    projects.slice(0, limit).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}
renderProjects(projects);
renderProjects(projects); // повторный вызов - всё равно 4, дубликатов нет
console.log("Задание 8: карточек -", projectsList.children.length); // 4
renderProjects(projects, 6);
console.log("Задание 8: лимит 6 → карточек -", projectsList.children.length); // 6

// ===== Задания 13 и 15: единое состояние =====
// Все выбранные фильтры хранятся здесь. Обработчики меняют эти переменные и вызывают updateProjects().
let category = "all";      // category = «выбранная категория»
let technology = "all";    // technology = «выбранная технология»
let sortBy = "default";    // sortBy = «вид сортировки»
let limit = 4;             // limit = «сколько карточек показать»
let query = "";            // ЛР13, задание 5: query = «текущий поисковый запрос»

// ===== Задание 9: категории =====
function filterProjects(projects, category = "all") { // filterProjects = «отбери по категории»
    if (category === "all") {
        return projects; // all - без ограничений
    }
    return projects.filter((project) => project.category === category); // новый массив, оригинал не меняется
}
categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        categoryButtons.forEach((otherButton) => otherButton.classList.remove("active")); // активна только одна
        button.classList.add("active");
        category = button.dataset.category; // data-category="shop" → "shop"
        limit = 4;                          // при смене фильтра лимит сбрасывается
        saveFilters();                      // ЛР14, задание 4: сохраняем фильтры
        updateProjects();
    });
});
console.log("Задание 9: магазинов -", filterProjects(projects, "shop").length, "| all -", filterProjects(projects).length); // 4 | 12

// ===== Задание 10: технологии =====
function filterByTechnology(projects, technology = "all") { // filterByTechnology = «отбери по технологии»
    if (technology === "all") {
        return projects;
    }
    return projects.filter((project) => project.technologies.includes(technology)); // точное совпадение строки
}
techSelect.addEventListener("change", () => {
    technology = techSelect.value; // value = выбранный option
    limit = 4;
    saveFilters(); // ЛР14, задание 4
    updateProjects();
});
console.log("Задание 10: React -", filterByTechnology(projects, "React").length,
    "| JavaScript -", filterByTechnology(projects, "JavaScript").length); // 2 | 8

// ===== Задание 11: сортировка =====
function sortProjects(projects, sortBy = "default") { // sortProjects = «отсортируй проекты»
    const sorted = [...projects]; // sorted = «копия»: sort() меняет массив, поэтому работаем с копией
    if (sortBy === "title-asc") {
        sorted.sort((a, b) => a.title.localeCompare(b.title)); // A-Z
    } else if (sortBy === "title-desc") {
        sorted.sort((a, b) => b.title.localeCompare(a.title)); // Z-A
    } else if (sortBy === "rating") {
        sorted.sort((a, b) => b.rating - a.rating);            // 5 → 1
    } else if (sortBy === "year") {
        sorted.sort((a, b) => b.year - a.year);                // 2026 → 2023
    }
    return sorted; // default - исходный порядок
}
sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters(); // ЛР14, задание 4
    updateProjects();
});
const byYear = sortProjects(projects, "year"); // byYear = «по году»
console.log("Задание 11: по году -", byYear.map((project) => project.year).join(", "));
console.log("Задание 11: исходный порядок id -", projects.map((project) => project.id).join(", ")); // 1, 2, ... 12

// ===== Задание 12: счётчик =====
function updateCounter(count) { // count = «сколько найдено»
    const shown = Math.min(count, limit); // shown = «сколько показано»: меньшее из найденных и лимита
    countText.textContent = "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}
updateCounter(12);
console.log("Задание 12:", countText.textContent); // Найдено: 12 из 12 · Показано: 4
updateCounter(2);
console.log("Задание 12:", countText.textContent); // Показано: 2
updateCounter(0);
console.log("Задание 12:", countText.textContent); // Показано: 0

// ===== Задание 13: показать ещё =====
function showMore() { // showMore = «показать ещё»
    limit = limit + 4; // 4 → 8 → 12
    updateProjects();
    console.log("Задание 13: limit =", limit);
}
showMoreBtn.addEventListener("click", showMore);

// ===== Задание 14: Empty State =====
function updateEmptyState(projects) {
    emptyState.classList.toggle("hidden", projects.length !== 0);   // сообщение только при 0
    showMoreBtn.classList.toggle("hidden", limit >= projects.length); // всё уже показано - кнопка не нужна
}

// ===== Задание 15: единое обновление =====
// Каждый этап получает результат предыдущего: поиск → категория → технология → сортировка → вывод.
// ЛР13, задание 5: первым шагом добавлен searchProjects() (функция объявлена в блоке ЛР13 ниже, hoisting).
function updateProjects() { // updateProjects = «обнови портфолио»
    const found = searchProjects(projects, query);                      // found = «найденные по запросу»
    const byCategory = filterProjects(found, category);                 // byCategory = «после категории»
    const byTechnology = filterByTechnology(byCategory, technology);    // byTechnology = «после технологии»
    const byFavorites = filterFavorites(byTechnology);                  // ЛР14, задание 8: «только избранное»
    const sorted = sortProjects(byFavorites, sortBy);                  // sorted = «отсортированные»
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}
updateProjects(); // начальный вызов после подключения событий: 4 из 12
console.log("Задание 15:", countText.textContent, "| исходный порядок сохранён:",
    projects.map((project) => project.id).join(",") === "1,2,3,4,5,6,7,8,9,10,11,12");


// ============================================================
// ЛАБОРАТОРНАЯ №13. Формы, RegExp, валидация, поиск. Git и GitHub
// Продолжение лабы №12: фильтры, сортировка, счётчик и Show More сохранены.
// Без innerHTML, таймеров, Storage, Promise, Fetch и библиотек.
// ============================================================

// ===== Задание 1: локальный репозиторий =====
// git init → .gitignore → git add . → git commit -m "Initial Growing Landing project" (см. git log).

// ===== Задание 2: поле поиска =====
const searchInput = document.querySelector("#project-search"); // searchInput = «поле поиска»
const searchClear = document.querySelector("#search-clear");   // searchClear = «кнопка очистки»

// ===== Задания 3 и 4: поиск по названию, описанию и технологиям =====
// Задание 3 искало только в title. В задании 4 добавили description и technologies через ||.
function searchProjects(projects, query = "") { // query = «запрос»
    query = query.trim().toLowerCase(); // " REACT " → "react"
    return projects.filter((project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query)) // хотя бы одна технология
    ); // filter возвращает новый массив, projects не меняется. Пустой запрос: includes("") = true → все проекты
}
console.log("Задание 3: 'coffee' →", searchProjects(projects, "coffee").map((p) => p.title)); // Coffee House
console.log("Задание 3: 'BOOK' →", searchProjects(projects, "BOOK").map((p) => p.title));     // Book Shop
console.log("Задание 3: 'zzz' →", searchProjects(projects, "zzz").length);                    // 0
console.log("Задание 4: ' REACT ' →", searchProjects(projects, " REACT ").map((p) => p.title)); // только по технологии
console.log("Задание 4: 'иссык' →", searchProjects(projects, "иссык").map((p) => p.title));    // только по описанию
console.log("Задание 4: '' →", searchProjects(projects, "").length, "| исходный массив -", projects.length); // 12 | 12

// ===== Задание 5: единое обновление проектов =====
// Состояние query добавлено рядом с category, technology, sortBy и limit (блок ЛР12).
// В updateProjects() первым шагом стоит searchProjects(), дальше прежние функции ЛР12:
// поиск → filterProjects → filterByTechnology → sortProjects → renderProjects → updateCounter → updateEmptyState.

// ЛР14, задание 11: прежний обработчик input заменён на вариант с Debounce (см. блок ЛР14).

searchClear.addEventListener("click", () => {
    searchInput.value = ""; // программное изменение value НЕ вызывает событие input,
    query = "";             // поэтому обновляем состояние и вызываем updateProjects() вручную
    limit = 4;
    updateProjects();
    searchInput.focus();
});

query = "react";
updateProjects();
console.log("Задание 5: 'react' →", countText.textContent); // Найдено: 2 из 12
query = "";
updateProjects();
console.log("Задание 5: очистка →", countText.textContent);  // Найдено: 12 из 12 · Показано: 4


// ===== Задание 6: форма обратной связи =====
// Разметка в index.html: form#contact-form novalidate, 6 полей (name, email, phone, service, message, agree),
// у каждого поля label + id + name + <small> для ошибки. Стили valid/invalid - в css/styles.css (блок ЛР13).
const contactForm = document.querySelector("#contact-form");     // contactForm = «форма»
const nameInput = document.querySelector("#contact-name");       // поля формы
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreeInput = document.querySelector("#contact-agree");
const nameError = document.querySelector("#name-error");         // места для ошибок
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agree-error");
const messageCounter = document.querySelector("#message-counter"); // счётчик 0 / 500
// ЛР14, задание 14: #form-feedback заменён блоком #form-status (Loading, Success, Error)
console.log("Задание 6: полей с name -", contactForm.querySelectorAll("[name]").length, "| novalidate -", contactForm.noValidate); // 6 | true

// ===== Регулярные выражения (теория, раздел 02) =====
// Без флага g: test() с g запоминает lastIndex, и повторная проверка может дать другой результат.
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u; // буквы любого алфавита (флаг u), слова через пробел или дефис
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // что-то@что-то.что-то, без пробелов и лишних @
const phoneRe = /^\+996\d{9}$/;                // +996 и ровно 9 цифр

// Общая функция вывода результата проверки. Возвращает true, если ошибки нет.
function showResult(input, error, message) { // message = «текст ошибки», "" = ошибки нет
    error.textContent = message;                                 // textContent, не innerHTML
    input.classList.toggle("invalid", message !== "");           // красная рамка
    input.classList.toggle("valid", message === "");             // зелёная рамка
    input.setAttribute("aria-invalid", String(message !== "")); // для скринридера
    return message === "";
}

// Снять стили и ошибки (нужно после reset(): он очищает значения, но не наши классы и тексты).
function clearResult(input, error) {
    error.textContent = "";
    input.classList.remove("invalid", "valid");
    input.removeAttribute("aria-invalid");
}

// ===== Задание 8: валидация имени =====
function validateName() {
    const name = nameInput.value.trim(); // trim() убирает пробелы по краям: "  Анна " → "Анна"
    let message = "";
    if (name === "") {
        message = "Введите имя";
    } else if (name.length < 2 || name.length > 50) {
        message = "Имя должно быть от 2 до 50 символов";
    } else if (!nameRe.test(name)) {
        message = "Только буквы, пробел или дефис (например, Анна-Мария)";
    }
    return showResult(nameInput, nameError, message);
}
// Проверка регулярки на примерах из методички:
console.log("Задание 8:", ["Өмүрбек", "Анна-Мария", "А", "Айбек123", ""].map((name) =>
    name + " → " + (name.length >= 2 && name.length <= 50 && nameRe.test(name))).join(" | "));

// ===== Задание 9: валидация email =====
function validateEmail() {
    const email = emailInput.value.trim();
    let message = "";
    if (email === "") {
        message = "Введите email";
    } else if (!emailRe.test(email)) {
        message = "Введите корректный email, например student@example.com";
    }
    return showResult(emailInput, emailError, message);
}
console.log("Задание 9:", ["student@example.com", "student@", "student.example.com"].map((email) =>
    email + " → " + emailRe.test(email)).join(" | ")); // true | false | false

// ===== Задание 10: валидация телефона =====
function validatePhone() {
    // Убираем пробелы, скобки и дефисы: "+996 (700) 123-456" → "+996700123456"
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    let message = "";
    if (phone === "") {
        message = "Введите телефон";
    } else if (!phoneRe.test(phone)) {
        message = "Формат: +996 (700) 123-456, после +996 ровно 9 цифр";
    }
    return showResult(phoneInput, phoneError, message);
}
console.log("Задание 10:", ["+996 (700) 123-456", "+996 (700) 123", "+7 (700) 123-456"].map((phone) =>
    phone + " → " + phoneRe.test(phone.replace(/[\s()-]/g, ""))).join(" | ")); // true | false | false

// ===== Задание 11: маска телефона =====
// Маска только помогает вводить номер красиво. Правильность всё равно проверяет validatePhone().
function formatPhone(value) { // value = «что сейчас в поле», возвращает отформатированную строку
    let digits = value.replace(/\D/g, ""); // \D - всё, что не цифра: оставляем только цифры
    const hasPlus = value.trim().startsWith("+"); // hasPlus = «номер начинается с +»
    // Пользователь печатает сам код: "+", "+9", "+99", "+996" - пока не трогаем, иначе "+" пропадёт.
    if (hasPlus && "996".startsWith(digits)) {
        return "+" + digits;
    }
    // Начали с "+", но код не 996 (например +7): маску не применяем, иначе +7 700... превратится
    // в кыргызский номер. Оставляем как ввели, а validatePhone() покажет ошибку «другой код».
    if (hasPlus && !digits.startsWith("996")) {
        return "+" + digits.slice(0, 12);
    }
    // Если номер начинается с кода страны (вставили "+996 700..." или "996700..."), отрезаем 996,
    // иначе код задвоится: +996 (996) ...
    if (digits.startsWith("996") && (hasPlus || digits.length > 9)) {
        digits = digits.slice(3);
    }
    // Местный формат с нулём: 0555 123 456 → 555 123 456
    if (!hasPlus && digits.startsWith("0")) {
        digits = digits.slice(1);
    }
    digits = digits.slice(0, 9); // национальная часть - максимум 9 цифр
    let result = digits ? `+996 (${digits.slice(0, 3)}` : ""; // пусто - поле очищено
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}
phoneInput.addEventListener("input", (event) => {
    // Backspace на разделителе: браузер удалил ")" или "-", а цифры остались те же,
    // и маска сразу вернула бы символ обратно. Поэтому при удалении вместе с ним убираем последнюю цифру.
    const isDelete = event.inputType && event.inputType.startsWith("delete");
    const before = phoneInput.value;
    let formatted = formatPhone(before);
    if (isDelete && formatted.length > before.length) {
        const digits = formatted.replace(/\D/g, "").slice(3); // цифры без 996
        formatted = formatPhone(digits.slice(0, -1));
    }
    // Стёрли все цифры после кода ("+996 (") - очищаем поле целиком, чтобы не стирать код по одной цифре.
    if (isDelete && formatted.replace(/\D/g, "").length <= 3) {
        formatted = "";
    }
    phoneInput.value = formatted;
    if (phoneInput.classList.contains("invalid")) validatePhone(); // ошибка исчезает, как только номер исправлен
});
console.log("Задание 11:", ["700123456", "+996700123456", "+99", "+996 (700) 123-456", "70012", ""].map((value) =>
    JSON.stringify(value) + " → " + JSON.stringify(formatPhone(value))).join(" | "));

// ===== Задание 12: остальные поля =====
function validateService() {
    const message = serviceSelect.value === "" ? "Выберите услугу" : ""; // пустой option имеет value=""
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";
    if (length === 0) {
        message = "Напишите сообщение";
    } else if (length < 10) {
        message = "Минимум 10 символов, сейчас " + length;
    } else if (length > 500) {
        message = "Максимум 500 символов";
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    // У checkbox важно не value, а checked: true - отмечен, false - нет
    const message = agreeInput.checked ? "" : "Нужно согласие на обработку данных";
    showResult(agreeInput, agreeError, message);
    agreeInput.closest(".checkbox-label").classList.toggle("invalid", message !== "");
    return message === "";
}

function updateMessageCounter() {
    messageCounter.textContent = messageInput.value.length + " / 500"; // фактическая длина, maxlength не даст > 500
}
messageInput.addEventListener("input", () => {
    updateMessageCounter();
    if (messageInput.classList.contains("invalid")) validateMessage();
});

// Повторная проверка поля, когда пользователь его исправляет:
// blur - ушёл из поля, change - подтвердил выбор в select или checkbox.
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
serviceSelect.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);
nameInput.addEventListener("input", () => { if (nameInput.classList.contains("invalid")) validateName(); });
emailInput.addEventListener("input", () => { if (emailInput.classList.contains("invalid")) validateEmail(); });

// ===== Задания 7 и 13: обработчик submit =====
// ЛР14, задание 13: прежний обработчик submit заменён асинхронным (см. блок ЛР14).
// Шесть проверок, FormData и Object.fromEntries() остались, добавились Promise и состояния формы.

// Снять ошибки и рамки со всех полей (вынесено из старого обработчика, нужно после reset()).
function clearValidation() {
    [[nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
        [serviceSelect, serviceError], [messageInput, messageError], [agreeInput, agreeError]]
        .forEach(([input, error]) => clearResult(input, error));
    agreeInput.closest(".checkbox-label").classList.remove("invalid");
}


// ===== Задание 14: связь услуг с формой =====
// Каждой услуге даём value, совпадающее с option.value в select#contact-service, и перерисовываем карточки.
const serviceValues = ["landing", "adaptive", "interactive", "webapp"]; // порядок как в developer.services
developer.services.forEach((service, index) => {
    service.value = serviceValues[index];
});
renderServices(developer.services); // теперь в карточках есть кнопки «Заказать»

function orderService(value) { // value = «какую услугу заказали»
    serviceSelect.value = value;  // выбираем нужный option
    validateService();            // ошибка «Выберите услугу» сразу пропадает
    contactForm.scrollIntoView({ behavior: "smooth", block: "start" }); // прокрутка к форме
    nameInput.focus({ preventScroll: true }); // фокус на имя (preventScroll - не мешаем плавной прокрутке)
}
console.log("Задание 14: кнопок «Заказать» -", document.querySelectorAll(".service-order").length); // 4

// ===== Приветствие: поле «Введите имя» + кнопка «Поздороваться» =====
const visitorInput = document.querySelector("#visitor-name");
const greetButton = document.querySelector("#greet-button");
const greetingMessage = document.querySelector("#greeting-message");

function greetVisitor() {
    const visitorName = visitorInput.value.trim(); // убираем пробелы по краям
    if (visitorName === "") {
        greetingMessage.textContent = "Сначала введите имя 🙂";
        visitorInput.focus();
        return;
    }
    greetingMessage.textContent = "Привет, " + visitorName + "! Рад знакомству 👋";
}

greetButton.addEventListener("click", greetVisitor);
visitorInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") greetVisitor(); // Enter работает как кнопка
});


// ============================================================
// ЛАБОРАТОРНАЯ №14. JSON, Storage, таймеры и асинхронность
// Продолжение лабы №13: дизайн и все функции сохранены.
// Без innerHTML, Fetch, ES Modules и библиотек. Сервера нет - отправка формы только имитируется.
// ============================================================

// Чтение JSON из localStorage с запасным значением.
// ?? подставит fallback, если ключа нет (getItem вернул null).
// try/catch - на случай, если в хранилище лежит испорченный JSON (parse бросит SyntaxError).
function readJSON(key, fallback) { // key = «ключ», fallback = «значение по умолчанию»
    try {
        return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
    } catch (err) {
        console.warn("ЛР14: повреждённый JSON в ключе", key, "-", err.message);
        return fallback;
    }
}

// ===== Задание 1: работа с JSON =====
const jsonProjects = JSON.stringify(projects); // jsonProjects = «проекты строкой»
const restored = JSON.parse(jsonProjects);     // restored = «восстановленный массив»
console.log("ЛР14 Задание 1:", typeof projects, "→", typeof jsonProjects, "→", Array.isArray(restored) ? "array" : typeof restored);
console.log("ЛР14 Задание 1: проектов было", projects.length, "| восстановлено", restored.length,
    "| первый:", restored[0].title, "| это копия, а не тот же массив:", restored !== projects);
console.log("ЛР14 Задание 1: начало строки JSON →", jsonProjects.slice(0, 60) + "...");

// ===== Задание 2: методы localStorage =====
// Проверяются на отдельной странице storage-test/index.html (отдельный origin: http://localhost:5501),
// чтобы clear() не стёр настройки этого сайта.

// ===== Задание 3: сохранение темы =====
function applyTheme(dark) { // dark = «тёмная тема?» (true/false)
    document.body.classList.toggle("dark", dark); // второй аргумент: true - добавить, false - убрать
    updateThemeButton(); // из ЛР11: иконка ☀/☾, aria-label и aria-pressed
}
applyTheme(localStorage.getItem("theme") === "dark"); // при загрузке: нет ключа → null → светлая
themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark"); // новое состояние - противоположное текущему
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    console.log("ЛР14 Задание 3: theme =", localStorage.getItem("theme"), "| aria-pressed =", themeBtn.getAttribute("aria-pressed"));
});

// ===== Задание 4: сохранение фильтров =====
// Три настройки в одном объекте → одна строка JSON под ключом "filters".
function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}
// Допустимые значения берём прямо из HTML, чтобы старое или испорченное значение не сломало фильтры.
const allowedCategories = [...categoryButtons].map((button) => button.dataset.category); // all, landing, shop, app
const allowedTech = [...techSelect.options].map((option) => option.value);
const allowedSort = [...sortSelect.options].map((option) => option.value);

const savedFilters = readJSON("filters", {}); // savedFilters = «сохранённые фильтры»
if (allowedCategories.includes(savedFilters.category)) category = savedFilters.category;
if (allowedTech.includes(savedFilters.technology)) technology = savedFilters.technology;
if (allowedSort.includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;
// Интерфейс должен совпадать с состоянием: активная кнопка и значения select.
categoryButtons.forEach((button) => button.classList.toggle("active", button.dataset.category === category));
techSelect.value = technology;
sortSelect.value = sortBy;
console.log("ЛР14 Задание 4: восстановлено →", { category, technology, sortBy });

// ===== Задание 5: черновик сообщения =====
messageInput.value = localStorage.getItem("draft") ?? ""; // нет черновика → пустая строка, а не "null"
updateMessageCounter(); // счётчик ЛР13 сразу показывает длину восстановленного текста
messageInput.addEventListener("input", () => {
    localStorage.setItem("draft", messageInput.value); // сохраняем только текст сообщения
});
console.log("ЛР14 Задание 5: черновик -", messageInput.value.length, "символов");

// ===== Задание 6: sessionStorage =====
// sessionStorage живёт, пока открыта вкладка: F5 его не стирает, а новая вкладка начинает с нуля.
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1; // строку "2" превращаем в число 2
sessionStorage.setItem("visits", String(visits));
document.querySelector("#visits").textContent = "Загрузок в этой вкладке: " + visits;
console.log("ЛР14 Задание 6: visits =", visits);

// ===== Задание 7: избранное =====
// Массив favorites объявлен в блоке ЛР12 (до первого рендера карточек).
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id); // повторный клик - убираем id
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites)); // [1, 5] → "[1,5]"
    updateFavoritesButton();
    updateProjects(); // карточки перерисуются с новым сердечком
    console.log("ЛР14 Задание 7: favorites =", localStorage.getItem("favorites"));
}

// ===== Задание 8: фильтр избранного =====
const favoritesBtn = document.querySelector("#favorites-toggle"); // favoritesBtn = «кнопка Избранное»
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
    limit = 4; // при смене режима снова первые 4
    updateFavoritesButton();
    updateProjects();
});
updateFavoritesButton();
updateProjects(); // первый рендер уже с восстановленными фильтрами и сердечками
console.log("ЛР14 Задание 8: избранных -", favorites.length, "|", countText.textContent);

// ===== Задания 9 и 10: автоматический слайдер =====
const slider = document.querySelector(".reviews-slider"); // slider = «блок отзывов»
let intervalId = null; // intervalId = «номер таймера»; null - таймер не запущен
function startSlider() {
    if (intervalId !== null) return; // уже идёт - второй интервал не создаём
    intervalId = setInterval(nextSlide, 3000); // передаём саму функцию, без скобок
    console.log("ЛР14 Задание 10: слайдер запущен, intervalId =", intervalId);
}
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null; // clearInterval сам переменную не обнуляет
    console.log("ЛР14 Задание 10: слайдер остановлен");
}
slider.addEventListener("mouseenter", stopSlider); // навели - пауза
slider.addEventListener("mouseleave", startSlider); // убрали курсор - снова
startSlider(); // один интервал после начального рендера отзывов (renderSlide в ЛР11)
startSlider(); // повторный вызов ничего не делает - проверка защиты от дубля

// ===== Задание 11: Debounce =====
function debounce(fn, delay = 300) {
    let timerId; // сохраняется между вызовами благодаря замыканию
    return (...args) => {             // rest: собираем все аргументы в массив
        clearTimeout(timerId);        // отменяем прошлый таймер
        timerId = setTimeout(() => fn(...args), delay); // spread: передаём аргументы дальше
    };
}
let renderCount = 0; // renderCount = «сколько раз поиск перерисовал карточки» (для проверки)
const delayedUpdate = debounce(() => {
    renderCount++;
    updateProjects();
    console.log("ЛР14 Задание 11: рендер №" + renderCount + ", query =", JSON.stringify(query));
}, 300); // создаём ОДИН раз, а не при каждом input
searchInput.addEventListener("input", () => {
    query = searchInput.value; // состояние обновляем сразу
    limit = 4;
    if (query === "") {
        updateProjects(); // очистили поле - результаты сразу
    } else {
        delayedUpdate();  // печатают - ждём паузу 300 мс
    }
});

// ===== Задание 12: Promise =====
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => { // имитация ответа сервера через 2 секунды
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
        }, 2000);
    });
}
sendForm(true)
    .then((result) => console.log("ЛР14 Задание 12: then →", result))
    .catch((err) => console.log("ЛР14 Задание 12: catch →", err.message))
    .finally(() => console.log("ЛР14 Задание 12: finally (true)"));
sendForm(false)
    .then((result) => console.log("ЛР14 Задание 12: then →", result))
    .catch((err) => console.log("ЛР14 Задание 12: catch →", err.message))
    .finally(() => console.log("ЛР14 Задание 12: finally (false)"));

// ===== Задание 14: состояния интерфейса =====
const formStatus = document.querySelector("#form-status");   // formStatus = «блок статуса»
const spinner = formStatus.querySelector(".spinner");         // spinner = «крутилка»
const statusText = document.querySelector("#status-text");    // statusText = «текст статуса»
const sendBtn = document.querySelector("#send-btn");          // sendBtn = «кнопка Отправить»
function setState(type, message = "") { // type: "loading" | "success" | "error"
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);
    formStatus.hidden = false;
    spinner.hidden = type !== "loading"; // спиннер только при загрузке
    statusText.textContent = message;
    const isLoading = type === "loading";
    sendBtn.disabled = isLoading;        // нельзя нажать второй раз
    contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
        field.disabled = isLoading;      // поля тоже блокируем на время отправки
    });
}

// ===== Задание 13: асинхронная отправка формы =====
let sending = false; // sending = «идёт отправка»
let testResult = null; // для защиты: в консоли testResult = true / false; null - случайно (70% успех)
contactForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // страница не перезагружается
    if (sending) return;    // повторный submit во время отправки игнорируем

    // Все 6 проверок ЛР13 вызываются отдельно, чтобы ошибки были видны сразу у всех полей.
    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];
    if (!checks.every(Boolean)) {
        contactForm.querySelector(".invalid").focus();
        return;
    }

    // FormData собираем ДО блокировки: disabled-поля в FormData не попадают.
    const data = Object.fromEntries(new FormData(contactForm));
    console.log("ЛР14 Задание 13: данные формы (локально) →", data);

    sending = true;
    setState("loading", "Отправляем...");
    try {
        const result = await sendForm(testResult ?? Math.random() > 0.3); // ждём, но страница не зависает
        contactForm.reset();
        clearValidation();
        localStorage.removeItem("draft"); // успех - черновик больше не нужен
        updateMessageCounter();           // 0 / 500
        setState("success", `${result} Спасибо, ${data.name.trim()}!`);
        console.log("ЛР14 Задание 13: успех, draft =", localStorage.getItem("draft"));
    } catch (err) {
        setState("error", err.message); // данные в полях и черновик остаются
        console.log("ЛР14 Задание 13: ошибка, draft сохранён -", localStorage.getItem("draft") !== null);
    } finally {
        sending = false;
        sendBtn.disabled = false;
        contactForm.querySelectorAll("input, select, textarea").forEach((field) => { field.disabled = false; });
    }
});

// ===== Задание 15: итог =====
console.log("ЛР14 Задание 15: ключи localStorage →", Object.keys(localStorage).join(", ") || "(пусто)");
