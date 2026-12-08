console.log("Growing Landing: about.js подключён");

// ===== Профиль (карточка вверху страницы) =====
const fullName = "Исаков Максат";
const profession = "Веб-разработчик";
const city = "Бишкек";
const age = 18;
const experience = 8;
const projectsCount = 5;

document.querySelector("#profile-title").textContent = fullName;
document.querySelector("#profile-job").textContent = profession;
document.querySelector("#profile-city").textContent = city;
document.querySelector("#profile-age").textContent = age + " лет";
document.querySelector("#profile-status").textContent = "Студент";
document.querySelector("#profile-about").textContent = "Привет! Меня зовут " + fullName + ". Я изучаю веб-разработку и создаю современные сайты.";

/*
   Наборы данных для проверки (меняйте значения выше и ниже, затем обновляйте страницу):
   1) успешный:       projectsCount = 5,  age = 20, experience = 8,
                      userRole = "student", isRegistered = true,  basePrice = 10000
   2) запрет доступа: projectsCount = 2,  age = 16, experience = 3,
                      userRole = "guest",   isRegistered = false, basePrice = 10000
   3) ошибочные:      projectsCount = -4, age = 20, experience = 8,
                      userRole = "student", isRegistered = true,  basePrice = -500
*/

// ===== Задание №1: уровень разработчика =====
let level;
if (projectsCount < 0) {
    level = "Ошибка: количество проектов не может быть отрицательным";
} else if (projectsCount === 0) {
    level = "Нет проектов";
} else if (projectsCount <= 2) {
    level = "Новичок";
} else if (projectsCount <= 5) {
    level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    level = "Продвинутый разработчик";
} else {
    level = "Опытный разработчик";
}

let ageStatus;
if (age >= 18) {
    ageStatus = "Совершеннолетний";
} else {
    ageStatus = "Несовершеннолетний";
}

let juniorStatus;
if (projectsCount < 0) {
    juniorStatus = "Нельзя определить: ошибочные данные";
} else if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorStatus = "Может претендовать на Junior";
} else {
    juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#level-projects").textContent = projectsCount;
document.querySelector("#level-result").textContent = level;
document.querySelector("#level-age").textContent = ageStatus;
document.querySelector("#level-junior").textContent = juniorStatus;

if (projectsCount < 0) {
    document.querySelector("#level-result").style.color = "#dc2626";
    document.querySelector("#level-junior").style.color = "#dc2626";
}

// ===== Задание №2: доступ и скидки =====
const userRole = "student";
const isRegistered = true;
const basePrice = 10000;

let accessStatus;
let accessColor;
if (!isRegistered) {
    accessStatus = "Доступ закрыт: пользователь не зарегистрирован";
    accessColor = "#dc2626";
} else if (age < 18) {
    accessStatus = "Доступ закрыт: пользователь несовершеннолетний";
    accessColor = "#dc2626";
} else if (userRole === "student" || userRole === "teacher") {
    accessStatus = "Доступ разрешён";
    accessColor = "#16a34a";
} else {
    accessStatus = "Доступ закрыт: нужен статус student или teacher";
    accessColor = "#dc2626";
}

let discountPercent;
if (userRole === "student") {
    discountPercent = 30;
} else if (userRole === "teacher") {
    discountPercent = 20;
} else {
    discountPercent = 0;
}

let priceText;
let discountText;
let finalText;
if (basePrice < 0) {
    priceText = "Ошибка: цена не может быть отрицательной";
    discountText = "—";
    finalText = "—";
} else {
    const discountSum = basePrice * discountPercent / 100;
    const finalPrice = basePrice - discountSum;
    priceText = basePrice + " сом";
    discountText = discountPercent + "% (" + discountSum + " сом)";
    finalText = finalPrice + " сом";
}

document.querySelector("#access-status").textContent = accessStatus;
document.querySelector("#access-status").style.color = accessColor;
document.querySelector("#access-price").textContent = priceText;
document.querySelector("#access-discount").textContent = discountText;
document.querySelector("#access-final").textContent = finalText;

if (basePrice < 0) {
    document.querySelector("#access-price").style.color = "#dc2626";
}

// ===== Задание №3: категория проекта (switch) =====
const projectType = document.querySelector("#projectType").value;

let categoryName;
let categoryDescription;
let categoryExample;

switch (projectType) {
    case "web":
        categoryName = "Веб-сайт";
        categoryDescription = "Сайт или веб-приложение, которое открывается в браузере";
        categoryExample = "Интернет-магазин";
        break;
    case "mobile":
        categoryName = "Мобильное приложение";
        categoryDescription = "Программа для смартфона с удобным интерфейсом";
        categoryExample = "Приложение доставки";
        break;
    case "game":
        categoryName = "Игра";
        categoryDescription = "Интерактивный проект с правилами, героями и уровнями";
        categoryExample = "2D-платформер";
        break;
    case "design":
        categoryName = "UX/UI дизайн";
        categoryDescription = "Внешний вид и удобство интерфейса, макеты экранов";
        categoryExample = "Макет в Figma";
        break;
    case "other":
        categoryName = "Другое";
        categoryDescription = "Проект, который не подходит под остальные категории";
        categoryExample = "Собственный проект";
        break;
    default:
        categoryName = "Категория не найдена";
        categoryDescription = "—";
        categoryExample = "—";
}

document.querySelector("#category-name").textContent = categoryName;
document.querySelector("#category-description").textContent = categoryDescription;
document.querySelector("#category-example").textContent = categoryExample;

// ===== Задание №4: итоговая карточка разработчика =====
// Проект считаем завершённым, если у разработчика уже есть не менее 5 проектов:
// значит, он довёл до конца достаточно работ. Меньше 5 (или ошибочные данные) — «В разработке».
const projectStatus = projectsCount >= 5 ? "Завершён" : "В разработке";

document.querySelector("#card-name").textContent = fullName;
document.querySelector("#card-age").textContent = age + " лет";
document.querySelector("#card-adult").textContent = ageStatus;
document.querySelector("#card-projects").textContent = projectsCount;
document.querySelector("#card-level").textContent = level;
document.querySelector("#card-experience").textContent = experience + " мес.";
document.querySelector("#card-junior").textContent = juniorStatus;

document.querySelector("#card-category").textContent = categoryName;
document.querySelector("#card-description").textContent = categoryDescription;
document.querySelector("#card-example").textContent = categoryExample;
document.querySelector("#card-project-status").textContent = projectStatus;

document.querySelector("#card-access").textContent = accessStatus;
document.querySelector("#card-access").style.color = accessColor;
document.querySelector("#card-price").textContent = priceText;
document.querySelector("#card-discount").textContent = discountText;
document.querySelector("#card-final").textContent = finalText;

if (projectsCount < 0) {
    document.querySelector("#card-level").style.color = "#dc2626";
    document.querySelector("#card-junior").style.color = "#dc2626";
}
if (basePrice < 0) {
    document.querySelector("#card-price").style.color = "#dc2626";
}
