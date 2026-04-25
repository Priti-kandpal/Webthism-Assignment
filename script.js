// smooth scroll
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// active nav
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 100;
    const height = sec.offsetHeight;

    if (top >= offset && top < offset + height) {
      current = sec.id;
    }
  });

  links.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// scroll reveal
const items = document.querySelectorAll(".card, .about, .contact");

const reveal = () => {
  items.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", reveal);
reveal();

// dynamic button hover
const btn = document.querySelector(".btn");

btn.addEventListener("mouseenter", () => {
  btn.style.background = "linear-gradient(45deg, #00bcd4, #0097a7)";
});

btn.addEventListener("mouseleave", () => {
  btn.style.background = "#00bcd4";
});