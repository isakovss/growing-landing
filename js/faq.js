export function initFAQ() {
    const faqQuestions = document.querySelectorAll(".faq-question");
    const faqItems = document.querySelectorAll(".faq-item");
    for (const question of faqQuestions) {
        question.addEventListener("click", () => {
            const item = question.closest(".faq-item");
            const wasOpen = item.classList.contains("active");

            for (const otherItem of faqItems) {
                setFaqState(otherItem, false);
            }
            setFaqState(item, !wasOpen);

        });
    }

    function setFaqState(item, isOpen) {
        const question = item.querySelector(".faq-question");
        const icon = item.querySelector(".faq-icon");
        item.classList.toggle("active", isOpen);
        question.setAttribute("aria-expanded", String(isOpen));
        icon.textContent = isOpen ? "−" : "+";
    }
}
