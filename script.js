
/* =========================
   MOBILE NAVIGATION
========================= */

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {

  navbar.classList.toggle("active");

  menuIcon.classList.toggle("bx-menu");
  menuIcon.classList.toggle("bx-x");

});

// Close menu when clicking a navigation link

document.querySelectorAll(".navbar a").forEach(link => {

  link.addEventListener("click", () => {

    navbar.classList.remove("active");

    menuIcon.classList.add("bx-menu");
    menuIcon.classList.remove("bx-x");

  });

});


/* =========================
   TYPING ANIMATION
========================= */

const typingText = document.querySelector(".typing-text");

const words = [
  "Student",
  "Web Developer",
  "Programmer",
  "Future Software Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if (deleting) {

    charIndex--;

  } else {

    charIndex++;

  }

  typingText.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 60 : 120;

  if (!deleting && charIndex === currentWord.length) {

    speed = 1500;
    deleting = true;

  } else if (deleting && charIndex === 0) {

    deleting = false;

    wordIndex++;

    if (wordIndex >= words.length) {
      wordIndex = 0;
    }

    speed = 400;

  }

  setTimeout(typeEffect, speed);

}

typeEffect();


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {

      link.classList.add("active");

    }

  });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
  ".home-content, .home-img, .about-content, .about-img, .skill-box, .service-box, .project-box, .contact form"
);

revealElements.forEach(element => {

  element.classList.add("reveal");

});

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    } else {

      entry.target.classList.remove("show");

    }

  });

}, {
  threshold: 0.15
});

revealElements.forEach(element => {

  observer.observe(element);

});


/* =========================
   CONTACT FORM VALIDATION
========================= */

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !email || !subject || !message) {

    formStatus.textContent = "Please complete all fields.";
    return;

  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {

    formStatus.textContent = "Please enter a valid email address.";
    return;

  }

  formStatus.textContent =
    "Your form is valid! Connect an email service to send your message.";

  contactForm.reset();

});


/* =========================
   CURRENT YEAR
========================= */

document.querySelector("#year").textContent =
  new Date().getFullYear();
