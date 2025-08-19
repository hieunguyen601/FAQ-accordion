const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  const plusIcon = item.querySelector(".plus");
  const minusIcon = item.querySelector(".minus");

  question.addEventListener("click", () => {
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.querySelector(".faq-answer").classList.remove("active");
        otherItem.querySelector(".plus").style.display = "inline";
        otherItem.querySelector(".minus").style.display = "none";
      }
    });

    const isActive = answer.classList.contains("active");
    if (isActive) {
      answer.classList.remove("active");
      plusIcon.style.display = "inline";
      minusIcon.style.display = "none";
    } else {
      answer.classList.add("active");
      plusIcon.style.display = "none";
      minusIcon.style.display = "inline";
    }
  });
});
