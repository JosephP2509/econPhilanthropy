const menuButton = document.getElementById("menuButton");
const siteNav = document.getElementById("siteNav");
const campaignForm = document.getElementById("campaignForm");
const formResponse = document.getElementById("formResponse");
const animatedNumbers = document.querySelectorAll(".count-number");
const fadeItems = document.querySelectorAll(".fade-up");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  const navLinks = siteNav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

function animateNumber(element) {
  const targetValue = Number(element.dataset.target);
  const hasDecimal = String(element.dataset.target).includes(".");
  const animationLength = 1500;
  const startTime = performance.now();

  function updateNumber(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / animationLength, 1);
    const currentValue = targetValue * progress;

    if (hasDecimal) {
      element.textContent = currentValue.toFixed(2).replace(/\.00$/, "");
    } else {
      element.textContent = Math.floor(currentValue).toLocaleString();
    }

    if (progress < 1) {
      requestAnimationFrame(updateNumber);
    } else {
      if (hasDecimal) {
        element.textContent = targetValue.toFixed(2).replace(/\.00$/, "");
      } else {
        element.textContent = targetValue.toLocaleString();
      }
    }
  }

  requestAnimationFrame(updateNumber);
}

const observer = new IntersectionObserver(
  (entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("show");

      if (entry.target.classList.contains("count-number")) {
        if (!entry.target.dataset.animated) {
          entry.target.dataset.animated = "true";
          animateNumber(entry.target);
        }
      }

      const numbersInside = entry.target.querySelectorAll(".count-number");
      if (numbersInside.length > 0) {
        numbersInside.forEach((number) => {
          if (!number.dataset.animated) {
            number.dataset.animated = "true";
            animateNumber(number);
          }
        });
      }

      currentObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2
  }
);

fadeItems.forEach((item) => {
  observer.observe(item);
});

animatedNumbers.forEach((number) => {
  observer.observe(number);
});

if (campaignForm && formResponse) {
  campaignForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(campaignForm);
    const name = formData.get("name");
    const interest = formData.get("interest");

    formResponse.textContent = `Thanks, ${name}. You're in for ${interest}. Nice choice. Doing nothing was never a great campaign strategy anyway.`;

    campaignForm.reset();
  });
}