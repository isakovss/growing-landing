export function initProfile() {
    const developer = {
        name: "Максат",
        position: "Frontend Developer",
        age: 19,
        projectCount: 2,
        monthsLearning: 4,
        isAvailable: true
    };
    developer.contacts = {
        email: "vibecoder@gmail.com",
        phone: "+996 000 000 000",
        city: "Бишкек"
    };
    developer.position = "JavaScript Developer";
    developer.projectCount = developer.projectCount + 1;
    const nameElement = document.querySelector("#developer-name");
    nameElement.textContent = developer.name;

    const positionElement = document.querySelector("#developer-position");
    positionElement.textContent = developer.position;

    document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
    document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

    document.querySelector("#stat-projects").textContent = developer.projectCount;
    document.querySelector("#stat-experience").textContent = developer.monthsLearning;

    const availabilityElement = document.querySelector("#developer-availability");
    if (developer.isAvailable === true) {
        availabilityElement.textContent = "Открыт к новым проектам";
    } else {
        availabilityElement.textContent = "Сейчас не принимаю проекты";
    }
    developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
    const skillsCountElement = document.querySelector("#skills-count");
    skillsCountElement.textContent = "Навыков: " + developer.skills.length;
    document.querySelector("#stat-skills").textContent = developer.skills.length;
    function createSkillTag(skill) {
        const tag = document.createElement("span");
        tag.classList.add("skill-badge");
        tag.textContent = skill;
        return tag;
    }

    function renderSkills(skills) {
        const container = document.querySelector("#skills-list");
        container.replaceChildren();
        for (let i = 0; i < skills.length; i++) {
            container.appendChild(createSkillTag(skills[i]));
        }
    }
    renderSkills(developer.skills);
    const visitorInput = document.querySelector("#visitor-name");
    const greetButton = document.querySelector("#greet-button");
    const greetingMessage = document.querySelector("#greeting-message");

    function greetVisitor() {
        const visitorName = visitorInput.value.trim();
        if (visitorName === "") {
            greetingMessage.textContent = "Сначала введите имя 🙂";
            visitorInput.focus();
            return;
        }
        greetingMessage.textContent = "Привет, " + visitorName + "! Рад знакомству 👋";
    }

    greetButton.addEventListener("click", greetVisitor);
    visitorInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") greetVisitor();
    });
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    document.querySelector("#visits").textContent = "Загрузок в этой вкладке: " + visits;
}
