const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreeInput = document.querySelector("#contact-agree");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agree-error");
const messageCounter = document.querySelector("#message-counter");
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function clearResult(input, error) {
    error.textContent = "";
    input.classList.remove("invalid", "valid");
    input.removeAttribute("aria-invalid");
}

function validateName() {
    const name = nameInput.value.trim();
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

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    let message = "";
    if (phone === "") {
        message = "Введите телефон";
    } else if (!phoneRe.test(phone)) {
        message = "Формат: +996 (700) 123-456, после +996 ровно 9 цифр";
    }
    return showResult(phoneInput, phoneError, message);
}

function formatPhone(value) {
    let digits = value.replace(/\D/g, "");
    const hasPlus = value.trim().startsWith("+");
    if (hasPlus && "996".startsWith(digits)) {
        return "+" + digits;
    }
    if (hasPlus && !digits.startsWith("996")) {
        return "+" + digits.slice(0, 12);
    }
    if (digits.startsWith("996") && (hasPlus || digits.length > 9)) {
        digits = digits.slice(3);
    }
    if (!hasPlus && digits.startsWith("0")) {
        digits = digits.slice(1);
    }
    digits = digits.slice(0, 9);
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}
export function orderService(value) {
    serviceSelect.value = value;
    serviceSelect.dispatchEvent(new Event("change"));
    contactForm.scrollIntoView({behavior: "smooth", block: "start"});
    nameInput.focus({preventScroll: true});
}

export function initForm() {
    messageInput.value = localStorage.getItem("draft") ?? "";
    updateMessageCounter();
    messageInput.addEventListener("input", () => {
        localStorage.setItem("draft", messageInput.value);
    });
    phoneInput.addEventListener("input", (event) => {
        const isDelete = event.inputType && event.inputType.startsWith("delete");
        const before = phoneInput.value;
        let formatted = formatPhone(before);
        if (isDelete && formatted.length > before.length) {
            const digits = formatted.replace(/\D/g, "").slice(3);
            formatted = formatPhone(digits.slice(0, -1));
        }
        if (isDelete && formatted.replace(/\D/g, "").length <= 3) {
            formatted = "";
        }
        phoneInput.value = formatted;
        if (phoneInput.classList.contains("invalid")) validatePhone();
    });

    function validateService() {
        const message = serviceSelect.value === "" ? "Выберите услугу" : "";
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
        const message = agreeInput.checked ? "" : "Нужно согласие на обработку данных";
        showResult(agreeInput, agreeError, message);
        agreeInput.closest(".checkbox-label").classList.toggle("invalid", message !== "");
        return message === "";
    }

    function updateMessageCounter() {
        messageCounter.textContent = messageInput.value.length + " / 500";
    }
    messageInput.addEventListener("input", () => {
        updateMessageCounter();
        if (messageInput.classList.contains("invalid")) validateMessage();
    });

    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    phoneInput.addEventListener("blur", validatePhone);
    serviceSelect.addEventListener("change", validateService);
    agreeInput.addEventListener("change", validateAgreement);
    nameInput.addEventListener("input", () => { if (nameInput.classList.contains("invalid")) validateName(); });
    emailInput.addEventListener("input", () => { if (emailInput.classList.contains("invalid")) validateEmail(); });

    function clearValidation() {
        [[nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
            [serviceSelect, serviceError], [messageInput, messageError], [agreeInput, agreeError]]
            .forEach(([input, error]) => clearResult(input, error));
        agreeInput.closest(".checkbox-label").classList.remove("invalid");
    }

    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve("Заявка принята!");
                else reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }, 2000);
        });
    }
    const formStatus = document.querySelector("#form-status");
    const spinner = formStatus.querySelector(".spinner");
    const statusText = document.querySelector("#status-text");
    const sendBtn = document.querySelector("#send-btn");
    function setState(type, message = "") {
        formStatus.classList.remove("loading", "success", "error");
        formStatus.classList.add(type);
        formStatus.hidden = false;
        spinner.hidden = type !== "loading";
        statusText.textContent = message;
        const isLoading = type === "loading";
        sendBtn.disabled = isLoading;
        contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
            field.disabled = isLoading;
        });
    }

    let sending = false;
    // Для проверки обоих исходов из консоли браузера.
    window.testResult = null;
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [validateName(), validateEmail(), validatePhone(),
            validateService(), validateMessage(), validateAgreement()];
        if (!checks.every(Boolean)) {
            contactForm.querySelector(".invalid").focus();
            return;
        }

        const data = Object.fromEntries(new FormData(contactForm));

        sending = true;
        setState("loading", "Отправляем...");
        try {
            const result = await sendForm(window.testResult ?? Math.random() > 0.3);
            contactForm.reset();
            clearValidation();
            localStorage.removeItem("draft");
            updateMessageCounter();
            setState("success", `${result} Спасибо, ${data.name.trim()}!`);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            sendBtn.disabled = false;
            contactForm.querySelectorAll("input, select, textarea").forEach((field) => { field.disabled = false; });
        }
    });
}
