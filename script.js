document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".sticky-nav");
  const menuToggle = document.querySelector(".sticky-nav-toggle");
  const menu = document.querySelector(".sticky-nav-menu");

  // Scroll event listener
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // Mobile menu toggle
  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      menu.classList.toggle("mobile-active");
      const icon = menuToggle.querySelector("i");
      if (icon.classList.contains("fa-bars")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Handle clicks on menu links (for mobile)
  const menuLinks = document.querySelectorAll(".sticky-nav-menu a");
  menuLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 768) {
        menu.classList.remove("mobile-active");
        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }

      // Remove active class from all links
      menuLinks.forEach((item) => item.classList.remove("active"));
      this.classList.add("active");
    });
  });
});

// Resize event handler to reset mobile menu
window.addEventListener("resize", function () {
  const menu = document.querySelector(".sticky-nav-menu");
  const menuToggle = document.querySelector(".sticky-nav-toggle");
  const icon = menuToggle?.querySelector("i");

  if (window.innerWidth > 768) {
    menu?.classList.remove("mobile-active");
    if (icon && icon.classList.contains("fa-times")) {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  }

  // Remove active class from all links and add to clicked link
  menuLinks.forEach((item) => item.classList.remove("active"));
  this.classList.add("active");
});

// Desktop: Highlight active section in menu on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".sticky-nav-menu a");

if (sections.length && navLinks.length) {
  const observerOptions = {
    threshold: [0.35, 0.5, 0.75],
    rootMargin: "0px 0px -20% 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          link.classList.remove("active");

          // robust comparison: use link.hash if present, otherwise href pathname+hash
          const linkHash = link.hash || link.getAttribute("href") || "";
          // linkHash will be like '#about' or ''
          if (linkHash === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

// Resize event handler to reset mobile menu (kept outside DOMContentLoaded for immediate response)
window.addEventListener("resize", function () {
  const menu = document.querySelector(".sticky-nav-menu");
  const menuToggle = document.querySelector(".sticky-nav-toggle");
  const icon = menuToggle?.querySelector("i");

  if (window.innerWidth > 768) {
    menu?.classList.remove("mobile-active");
    if (icon && icon.classList.contains("fa-times")) {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  }
});

// Highlight active section in menu on scroll
//   const sections = document.querySelectorAll("section[id]");
//   const navLinks = document.querySelectorAll(".sticky-nav-menu a");

//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           const id = entry.target.getAttribute("id");
//           navLinks.forEach((link) => {
//             link.classList.remove("active");
//             if (link.getAttribute("href") === `#${id}`) {
//               link.classList.add("active");
//             }
//           });
//         }
//       });
//     },
//     { threshold: 0.5 }
//   );

//   sections.forEach((section) => observer.observe(section));
// });
