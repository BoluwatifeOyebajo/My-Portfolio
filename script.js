// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".sticky-nav");
  const menuToggle = document.querySelector(".sticky-nav-toggle");
  const menu = document.querySelector(".sticky-nav-menu");

  // Scroll event listener - Add 'scrolled' class when page is scrolled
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

  // Handle clicks on menu links
  const menuLinks = document.querySelectorAll(".sticky-nav-menu a");
  menuLinks.forEach((link) => {
    link.addEventListener("click", function () {
      // Only close mobile menu and manually set active on mobile
      if (window.innerWidth <= 768) {
        menu.classList.remove("mobile-active");
        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");

        // Manually update active state on mobile
        menuLinks.forEach((item) => item.classList.remove("active"));
        this.classList.add("active");
      }
      // On desktop, let IntersectionObserver handle the active state
    });
  });

  // Desktop & Mobile: Highlight active section in menu on scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".sticky-nav-menu a");

  if (sections.length && navLinks.length) {
    let visibleSections = new Map();

    const observerOptions = {
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
      rootMargin: "-80px 0px -40% 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute("id");

        if (entry.isIntersecting) {
          visibleSections.set(id, entry.intersectionRatio);
        } else {
          visibleSections.delete(id);
        }
      });

      // Find the section with the highest intersection ratio
      let maxRatio = 0;
      let activeId = null;

      visibleSections.forEach((ratio, id) => {
        if (ratio > maxRatio) {
          maxRatio = ratio;
          activeId = id;
        }
      });

      // Update active nav link
      if (activeId) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          const linkHash = link.hash || link.getAttribute("href") || "";
          if (linkHash === `#${activeId}`) {
            link.classList.add("active");
          }
        });
      }
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));
  }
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
});
