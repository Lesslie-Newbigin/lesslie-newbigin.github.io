(function () {
  "use strict";

  var root = document.documentElement;
  var pageDetails = {
    home: {
      title: "Lesslie Newbigin — Cybersecurity Student & Researcher",
      description: "Lesslie Newbigin's cybersecurity portfolio: projects, research interests and CYTRIXX."
    },
    about: {
      title: "About — Lesslie Newbigin",
      description: "Education, journey and community involvement of Lesslie Newbigin."
    },
    focus: {
      title: "Focus areas — Lesslie Newbigin",
      description: "Cybersecurity areas of interest and technical foundations."
    },
    projects: {
      title: "Projects — Lesslie Newbigin",
      description: "Cybersecurity and technology projects by Lesslie Newbigin."
    },
    credentials: {
      title: "Credentials — Lesslie Newbigin",
      description: "Certifications, training and community contributions."
    },
    research: {
      title: "Research & learning — Lesslie Newbigin",
      description: "Research interests and ongoing cybersecurity learning."
    },
    cytrixx: {
      title: "CYTRIXX — Lesslie Newbigin",
      description: "CYTRIXX: Cybersecurity Research, AI and Technology."
    },
    contact: {
      title: "Contact — Lesslie Newbigin",
      description: "Contact Lesslie Newbigin through email, GitHub or LinkedIn."
    }
  };
  var requestedPage = new URLSearchParams(window.location.search).get("page") || "home";
  var activePage = Object.prototype.hasOwnProperty.call(pageDetails, requestedPage) ? requestedPage : "home";
  document.body.setAttribute("data-page", activePage);
  document.title = pageDetails[activePage].title;
  var description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", pageDetails[activePage].description);
  document.querySelectorAll("main > section").forEach(function (section) {
    section.hidden = section.id !== activePage;
  });
  document.querySelectorAll("[data-page-link]").forEach(function (link) {
    if (link.getAttribute("data-page-link") === activePage) link.setAttribute("aria-current", "page");
  });

  var themeButton = document.querySelector(".theme-toggle");
  var themeText = document.querySelector(".theme-toggle__text");
  var themeIcon = document.querySelector(".theme-toggle__icon");

  if (window.localStorage.getItem("portfolio-theme") === "light") {
    root.setAttribute("data-theme", "light");
    themeButton.setAttribute("aria-label", "Switch to dark theme");
    themeButton.setAttribute("title", "Switch to dark theme");
    themeText.textContent = "Dark";
    themeIcon.textContent = "◑";
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") !== "light";
      root.setAttribute("data-theme", isLight ? "light" : "dark");
      window.localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
      themeButton.setAttribute("aria-label", "Switch to " + (isLight ? "dark" : "light") + " theme");
      themeButton.setAttribute("title", "Switch to " + (isLight ? "dark" : "light") + " theme");
      themeText.textContent = isLight ? "Dark" : "Light";
      themeIcon.textContent = isLight ? "◑" : "◐";
    });
  }

  var filterButtons = document.querySelectorAll(".filter-button");
  var projectCards = document.querySelectorAll(".project-card[data-category]");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (item) {
        var active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach(function (card) {
        var categories = card.getAttribute("data-category").split(/\s+/);
        card.hidden = filter !== "all" && categories.indexOf(filter) === -1;
      });
    });
  });

  var revealItems = document.querySelectorAll(
    ".section-heading, .about-copy, .education-card, .interest-card, .toolkit, " +
    ".project-card, .credential-row, .contribution-card, .research-block__body, .cytrixx__content, .contact-links"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) {
      item.classList.add("reveal-on-scroll");
      revealObserver.observe(item);
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
