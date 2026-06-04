/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});

/* close menu when link is clicked */
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");
  });
});

/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* =========================
   ACTIVE NAV LINK
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll('a[href^="#"]');

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (pageYOffset >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active-link");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active-link");
    }
  });
});

/* =========================
   EMAILJS CONTACT FORM
========================= */

/* INIT EMAILJS (plain JS) */
emailjs.init("SwAFYNudkNlW-i_z4"); 
// replace with your EmailJS public key

const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  sendBtn.textContent = "Sending...";
  sendBtn.disabled = true;

  const templateParams = {
    from_name: name,
    from_email: email,
    message: message
  };

  emailjs
    .send(
      "service_sqtcqok",
      "template_app9e8e",
      templateParams
    )
    .then(() => {
      statusMsg.textContent = "Message sent successfully ✅";
      statusMsg.className = "text-green-400 text-center mt-2";

      form.reset();
    })
    .catch(() => {
      statusMsg.textContent = "Failed to send message ❌ Try again";
      statusMsg.className = "text-red-400 text-center mt-2";
    })
    .finally(() => {
      sendBtn.textContent = "Send Message";
      sendBtn.disabled = false;
    });
});