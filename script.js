if (window.innerWidth >= 768) {
  document.body.style.zoom = "125%";
} else {
  document.body.style.zoom = "100%";
}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

const options = {
  root: null,
  threshold: 0.4,
  rootMargin: "0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const activeId = entry.target.getAttribute("id");

      navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${activeId}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }
  });
}, options);

sections.forEach((section) => {
  observer.observe(section);
});

// ========= progress bar ========= //

const progressBar = document.querySelector(".prog");
const indicator = document.querySelector(".indicator span");

window.addEventListener("scroll", () => {
  let scrolled = window.scrollY;
  const documentHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercentage = Math.round((scrolled / documentHeight) * 100);
  progressBar.style.height = `${scrollPercentage}%`;
  indicator.textContent = `${Number(scrollPercentage)}%`;

  if (scrollPercentage >= 100) {
    indicator.textContent = "completed!";
  }
});

// ========== typing animaition ============= //

let title = document.querySelector(".animaition-typing");

const texts = [
  "Front-End Developer",
  "Web Developer",
  "Responsive Web Designer",
  "Software Engneer",
];

type(texts[3], 0);

function type(text, i) {
  if (i > text.length) {
    setTimeout(() => {
      return erase(text, i);
    }, 1000);
    return;
  }
  setTimeout(() => {
    let sliced = text.slice(0, i);
    title.textContent = sliced;
    type(text, ++i);
  }, 200);
}

function erase(text, i) {
  setTimeout(() => {
    i--;

    let sliced = text.slice(0, i);
    title.textContent = sliced;

    if (i === 0) {
      setTimeout(() => {
        let randomIndex = Math.floor(Math.random() * texts.length);
        type(texts[randomIndex], 0);
      }, 1000);

      return;
    }

    erase(text, i);
  }, 200);
}

// ============== hamburger menu ============== //

const menuBtn = document.querySelector(".menu-btn");
const NavLinks = document.querySelector(".nav-div");
const overlay = document.querySelector(".overlay");

function closeMenu() {
  NavLinks.classList.remove("show");
  overlay.classList.remove("show");
  document.body.classList.remove("menu-open");
}

menuBtn.addEventListener("click", () => {
  NavLinks.classList.toggle("show");
  overlay.classList.toggle("show");
  document.body.classList.toggle("menu-open");
});

const links = document.querySelectorAll(".nav-div a");

links.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", () => {
  if (NavLinks.classList.contains("show")) {
    closeMenu();
  }
});

overlay.addEventListener("click", closeMenu);

// ================ project filter ============== //

const allBtn = document.querySelector("#all");
const frontBtn = document.querySelector("#front");
const cppBtn = document.querySelector("#cpp");

const projects = document.querySelectorAll(".one-proj");

allBtn.addEventListener("click", () => {
  projects.forEach((project) => {
    project.classList.add("show");
  });
  allBtn.classList.add("active");
  frontBtn.classList.remove("active");
  cppBtn.classList.remove("active");
});

frontBtn.addEventListener("click", () => {
  projects.forEach((project) => {
    if (project.dataset.category === "frontEnd") {
      project.classList.remove("hide");
      project.classList.add("show");
    } else {
      project.classList.remove("show");
      project.classList.add("hide");
    }
  });
  frontBtn.classList.add("active");
  allBtn.classList.remove("active");
  cppBtn.classList.remove("active");
});

cppBtn.addEventListener("click", () => {
  projects.forEach((project) => {
    if (project.dataset.category === "cpp") {
      project.classList.remove("hide");
      project.classList.add("show");
    } else {
      project.classList.remove("show");
      project.classList.add("hide");
    }
  });
  cppBtn.classList.add("active");
  allBtn.classList.remove("active");
  frontBtn.classList.remove("active");
});

// =============================== //

const header = document.querySelector("header");

let lastScrollY = window.scrollY;
let ticking = false;

window.addEventListener("scroll", () => {
  if (ticking) return;

  ticking = true;

  requestAnimationFrame(() => {
    const currentScrollY = window.scrollY;
    const difference = currentScrollY - lastScrollY;

    if (currentScrollY < 100) {
      header.classList.remove("hide-navbar");
      lastScrollY = currentScrollY;
    } else if (difference > 8) {
      header.classList.add("hide-navbar");
      lastScrollY = currentScrollY;
    } else if (difference < -8) {
      header.classList.remove("hide-navbar");
      lastScrollY = currentScrollY;
    }

    ticking = false;
  });
});