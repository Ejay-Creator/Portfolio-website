const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle?.querySelector("i");

const cards = document.querySelectorAll(".project-card");
const emailBtn = document.querySelector(".contact-btn");

/* MOBILE MENU */
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* CLOSE MENU ON LINK CLICK */
if (navLinks) {
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("active");
    }
  });
}

/* PROJECT ANIMATION (SAFE) */
if (cards.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
}

/* EMAIL */
if (emailBtn) {
  emailBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const recipient = "emmanueljunior2500@gmail.com";
    const subject = "Portfolio Inquiry";
    const body = "Hello Emmanuel,%0D%0A%0D%0AI would like to work with you.";

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}

/* THEME TOGGLE */
if (themeToggle && themeIcon) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("orange-theme");

    const isOrange = document.body.classList.contains("orange-theme");

    themeIcon.classList.toggle("fa-moon", !isOrange);
    themeIcon.classList.toggle("fa-sun", isOrange);
  });
}