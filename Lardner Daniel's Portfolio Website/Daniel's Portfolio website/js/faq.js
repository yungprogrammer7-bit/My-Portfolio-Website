/* Accessible, single-open FAQ accordion shared by the homepage and FAQ page. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-faq-accordion]").forEach((accordion) => {
    const faqItems = [...accordion.querySelectorAll(".faq-item")];

    faqItems.forEach((faqItem) => {
      const questionButton = faqItem.querySelector(".faq-question");
      const answerPanel = faqItem.querySelector(".faq-answer");
      if (!questionButton || !answerPanel) return;

      questionButton.addEventListener("click", () => {
        const shouldOpen = questionButton.getAttribute("aria-expanded") !== "true";

        faqItems.forEach((item) => {
          const itemQuestion = item.querySelector(".faq-question");
          const itemAnswer = item.querySelector(".faq-answer");
          const isActiveItem = item === faqItem && shouldOpen;

          item.classList.toggle("is-open", isActiveItem);
          itemQuestion?.setAttribute("aria-expanded", String(isActiveItem));
          if (itemAnswer) {
            if (isActiveItem) itemAnswer.removeAttribute("inert");
            else itemAnswer.setAttribute("inert", "");
          }
        });
      });
    });
  });
});
