const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");
const filterButtons = document.querySelectorAll(".filter-button");
const propertyCards = document.querySelectorAll(".property-card");
const budgetRange = document.querySelector("#budget-range");
const budgetValue = document.querySelector("#budget-value");
const scoreValue = document.querySelector("#score-value");
const contactForm = document.querySelector(".contact-form");
const searchPanel = document.querySelector(".search-panel");

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navMenu.classList.toggle("is-open");
    document.body.classList.toggle("nav-open");
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    propertyCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

function updateEstimator() {
  const monthlyBudget = Number(budgetRange.value);
  const progress = (monthlyBudget - Number(budgetRange.min)) / (Number(budgetRange.max) - Number(budgetRange.min));
  const score = Math.round(54 + progress * 42);

  budgetValue.textContent = moneyFormatter.format(monthlyBudget);
  scoreValue.textContent = score;
}

if (budgetRange && budgetValue && scoreValue) {
  budgetRange.addEventListener("input", updateEstimator);
  updateEstimator();
}

function handleFormSuccess(form, message) {
  const note = form.querySelector(".form-note");
  if (note) {
    note.textContent = message;
  }
  form.reset();
  if (form === contactForm && budgetRange && budgetValue && scoreValue) {
    updateEstimator();
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleFormSuccess(contactForm, "Thanks. Your MarvelHaus request is ready for an advisor.");
  });
}

if (searchPanel) {
  searchPanel.addEventListener("submit", (event) => {
    event.preventDefault();
    const propertySection = document.querySelector("#properties");
    if (propertySection) {
      propertySection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "properties.html";
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
