const filterButtons = document.querySelectorAll(".filter-button");
const workCards = document.querySelectorAll(".work-card");

document.documentElement.classList.add("has-js");

const revealCard = (card) => {
  card.classList.add("is-visible");
};

const revealObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealCard(entry.target);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16 },
      )
    : null;

workCards.forEach((card) => {
  if (revealObserver) {
    revealObserver.observe(card);
  } else {
    revealCard(card);
  }
});

// 実績を追加した場合は、HTML側の data-category とボタンの data-filter を合わせるだけで絞り込みできます。
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    workCards.forEach((card) => {
      const shouldShow =
        selectedCategory === "すべて" || card.dataset.category === selectedCategory;
      card.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) {
        revealCard(card);
      }
    });
  });
});
