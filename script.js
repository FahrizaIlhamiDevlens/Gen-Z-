/* =========================
   SMOOTH SCROLL
   ========================= */
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");

    if (targetId !== "#") {
      document.querySelector(targetId).scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

/* =========================
   TYPING EFFECT (JUDUL)
   ========================= */
const text = "Gen Z Itu Keren Loh 😎";
let index = 0;
const speed = 70;

function typeEffect() {
  const title = document.querySelector(".container1 h2");

  if (index < text.length) {
    title.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed); // variasi kecepatan
  }
}

// kosongkan dulu biar animasi jalan
document.querySelector(".container1 h2").innerHTML = "";
typeEffect();

/* =========================
   ANIMASI SCROLL (FADE UP)
   ========================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll(".container2, .karya").forEach((el) => {
  el.style.opacity = 0;
  el.style.transform = "translateY(60px)";
  el.style.transition = "all 1s ease";

  observer.observe(el);
});

/* =========================
   NAVBAR SCROLL EFFECT
   ========================= */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.7)";
    navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.3)";
    navbar.style.boxShadow = "none";
  }
});

/* =========================
   ACTIVE MENU SAAT SCROLL
   ========================= */
const sections = document.querySelectorAll("div");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("class");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.textContent.toLowerCase().includes(current)) {
      link.classList.add("active");
    }
  });
});

/* =========================
   PARALLAX EFFECT
   ========================= */
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".container1");
  let scroll = window.scrollY;

  hero.style.transform = `translateY(${scroll * 0.3}px)`;
});

/* =========================
   HOVER GLOW EFFECT GAMBAR
   ========================= */
document.querySelectorAll(".karya img").forEach((img) => {
  img.addEventListener("mouseenter", () => {
    img.style.boxShadow = "0 0 25px #00f7ff";
  });

  img.addEventListener("mouseleave", () => {
    img.style.boxShadow = "none";
  });
});

/* =========================
   DARK MODE + SAVE
   ========================= */
const navContainer = document.querySelector(".nav-container");

const darkBtn = document.createElement("button");
darkBtn.innerText = "⚫";
darkBtn.style.marginLeft = "15px";
darkBtn.style.cursor = "pointer";
darkBtn.style.padding = "6px 12px";
darkBtn.style.borderRadius = "8px";
darkBtn.style.border = "none";

navContainer.appendChild(darkBtn);

// load preferensi
if (localStorage.getItem("darkMode") === "on") {
  document.body.classList.add("dark-mode");
}

// toggle
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "on");
  } else {
    localStorage.setItem("darkMode", "off");
  }
});

/* =========================
   STYLE TAMBAHAN (ACTIVE + DARK)
   ========================= */
const style = document.createElement("style");
style.innerHTML = `
  .active {
    color: rgb(0, 0, 0) !important;
    font-weight: bold;
  }

  .dark-mode {
    background: linear-gradient(135deg, #141e30, #243b55);
    color: rgb(238, 33, 33);
    transition: 0.5s;
  }

  .dark-mode .container2 {
    background: rgba(255,255,255,0.05);
  }
`;
document.head.appendChild(style);


