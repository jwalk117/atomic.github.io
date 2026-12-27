
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;


  // THEME MANAGEMENT

  const themeButton = document.querySelector(".theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
  );

  function getPreferredTheme() {
    try {
      const savedTheme = localStorage.getItem("atomic-theme");

      if (savedTheme === "light" || savedTheme === "dark") {
        return savedTheme;
      }
    } catch (error) {
      // Continue using the system preference.
    }

    return systemTheme.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    body.dataset.theme = theme;

    if (themeButton) {
      const nextTheme = theme === "dark" ? "light" : "dark";

      themeButton.setAttribute(
        "aria-label",
        `Switch to ${nextTheme} mode`
      );

      themeButton.setAttribute(
        "title",
        `Switch to ${nextTheme} mode`
      );
    }

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        theme === "dark" ? "#171816" : "#f7f7f5"
      );
    }
  }

  applyTheme(getPreferredTheme());

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const currentTheme = body.dataset.theme;
      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      applyTheme(nextTheme);

      try {
        localStorage.setItem("atomic-theme", nextTheme);
      } catch (error) {
        // Theme still works for this session.
      }
    });
  }

  // Follow system appearance until the user explicitly
  // chooses a theme.

  systemTheme.addEventListener("change", (event) => {
    let savedTheme = null;

    try {
      savedTheme = localStorage.getItem("atomic-theme");
    } catch (error) {
      // Ignore unavailable storage.
    }

    if (!savedTheme) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });


  
  // MOBILE NAVIGATION
  

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  function closeNavigation() {
    if (!menuButton || !nav) return;

    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });
  }



  // PRODUCTS DROPDOWN
  

  const dropdowns = document.querySelectorAll(".nav-dropdown");

  dropdowns.forEach((dropdown) => {
    const button = dropdown.querySelector(".dropdown-toggle");

    if (!button) return;

    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const wasOpen = dropdown.classList.contains("open");

      //Close other dropdowns first.
      dropdowns.forEach((other) => {
        other.classList.remove("open");

        const otherButton = other.querySelector(".dropdown-toggle");

        if (otherButton) {
          otherButton.setAttribute("aria-expanded", "false");
        }
      });

      if (!wasOpen) {
        dropdown.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });


  
  // OUTSIDE CLICK
  

  document.addEventListener("click", (event) => {
    dropdowns.forEach((dropdown) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }
      }
    });
  });


  
  KEYBOARD ACCESSIBILITY


  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavigation();

      dropdowns.forEach((dropdown) => {
        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }
      });
    }
  });



   //AUTOMATIC COPYRIGHT YEAR


  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

});
