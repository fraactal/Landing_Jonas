const root = document.documentElement;
const body = document.body;
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const slideLinks = Array.from(document.querySelectorAll("[data-slide-target]"));
const slidesTrack = document.getElementById("slides-track");
const slides = Array.from(document.querySelectorAll(".slide[data-slide]"));
const prevButton = document.getElementById("prev-slide");
const nextButton = document.getElementById("next-slide");
const indicatorsWrap = document.getElementById("carousel-indicators");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopMedia = window.matchMedia("(min-width: 961px)");

let activeIndex = 0;
let isDesktopSlider = desktopMedia.matches;
let indicatorButtons = [];
let observer;
let ignoreHashChange = false;

function getSlideIndexById(targetId) {
  if (!targetId) {
    return -1;
  }

  return slides.findIndex((slide) => slide.id === targetId);
}

function syncHash(index) {
  const slideId = slides[index]?.id;
  if (!slideId) {
    return;
  }

  const nextHash = `#${slideId}`;
  if (window.location.hash === nextHash) {
    return;
  }

  ignoreHashChange = true;
  window.history.replaceState(null, "", nextHash);
  window.setTimeout(() => {
    ignoreHashChange = false;
  }, 0);
}

function buildIndicators() {
  if (!indicatorsWrap) {
    return;
  }

  indicatorsWrap.innerHTML = "";
  indicatorButtons = slides.map((slide, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Ir a ${slide.id}`);
    button.addEventListener("click", () => goToSlide(index, { userTriggered: true, updateHash: true }));
    indicatorsWrap.appendChild(button);
    return button;
  });
}

function updateNavState() {
  const currentId = slides[activeIndex]?.id;

  slideLinks.forEach((link) => {
    const isActive = link.dataset.slideTarget === currentId;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  indicatorButtons.forEach((button, index) => {
    button.classList.toggle("is-active", index === activeIndex);
  });
}

function updateControls() {
  if (prevButton) {
    prevButton.disabled = activeIndex === 0;
  }

  if (nextButton) {
    nextButton.disabled = activeIndex === slides.length - 1;
  }
}

function applySlideTransform() {
  if (!slidesTrack || !isDesktopSlider) {
    return;
  }

  slidesTrack.style.transform = `translateX(-${activeIndex * 100}%)`;
}

function closeSidebar() {
  if (!sidebar || !menuToggle || !sidebarOverlay) {
    return;
  }

  sidebar.classList.remove("is-open");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  sidebarOverlay.classList.remove("is-open");
  sidebarOverlay.hidden = true;
}

function openSidebar() {
  if (!sidebar || !menuToggle || !sidebarOverlay) {
    return;
  }

  sidebar.classList.add("is-open");
  menuToggle.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
  sidebarOverlay.hidden = false;
  sidebarOverlay.classList.add("is-open");
}

function toggleSidebar() {
  if (!sidebar) {
    return;
  }

  if (sidebar.classList.contains("is-open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

function goToSlide(index, options = {}) {
  const normalizedIndex = Number(index);
  const { userTriggered = false, updateHash = false } = options;

  if (!Number.isInteger(normalizedIndex) || normalizedIndex < 0 || normalizedIndex >= slides.length) {
    return;
  }

  activeIndex = normalizedIndex;
  updateNavState();
  updateControls();

  if (updateHash) {
    syncHash(activeIndex);
  }

  if (isDesktopSlider) {
    applySlideTransform();
    return;
  }

  if (userTriggered) {
    slides[activeIndex].scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  }
}

function handleNavClick(event) {
  const link = event.currentTarget;
  const targetId = link.dataset.slideTarget;
  const targetIndex = getSlideIndexById(targetId);

  if (targetIndex === -1) {
    return;
  }

  event.preventDefault();
  goToSlide(targetIndex, { userTriggered: true, updateHash: true });

  if (!isDesktopSlider) {
    closeSidebar();
  }
}

function observeSections() {
  if (observer) {
    observer.disconnect();
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (isDesktopSlider) {
        return;
      }

      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

      if (!visible) {
        return;
      }

      const index = slides.findIndex((slide) => slide.id === visible.target.id);
      if (index >= 0) {
        activeIndex = index;
        updateNavState();
        updateControls();
      }
    },
    {
      rootMargin: "-25% 0px -45% 0px",
      threshold: [0.25, 0.5, 0.7],
    }
  );

  slides.forEach((slide) => observer.observe(slide));
}

function syncMode() {
  isDesktopSlider = desktopMedia.matches;
  body.classList.toggle("is-desktop-slider", isDesktopSlider);
  slidesTrack?.style.removeProperty("transform");

  if (isDesktopSlider) {
    closeSidebar();
    applySlideTransform();
  }
}

function handleHashChange() {
  if (ignoreHashChange) {
    return;
  }

  const targetId = window.location.hash.replace("#", "");
  const targetIndex = getSlideIndexById(targetId);

  if (targetIndex === -1) {
    return;
  }

  goToSlide(targetIndex, { userTriggered: false, updateHash: false });
}

function handleKeyboard(event) {
  if (!isDesktopSlider) {
    return;
  }

  const targetTag = document.activeElement?.tagName;
  if (targetTag === "INPUT" || targetTag === "TEXTAREA" || targetTag === "SELECT") {
    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    goToSlide(Math.min(activeIndex + 1, slides.length - 1), { userTriggered: true, updateHash: true });
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToSlide(Math.max(activeIndex - 1, 0), { userTriggered: true, updateHash: true });
  }
}

function init() {
  root.classList.add("js");
  buildIndicators();
  observeSections();
  syncMode();

  const initialIndex = getSlideIndexById(window.location.hash.replace("#", ""));
  if (initialIndex >= 0) {
    goToSlide(initialIndex, { updateHash: false });
  } else {
    goToSlide(0, { updateHash: false });
  }

  slideLinks.forEach((link) => link.addEventListener("click", handleNavClick));

  menuToggle?.addEventListener("click", toggleSidebar);
  sidebarOverlay?.addEventListener("click", closeSidebar);
  prevButton?.addEventListener("click", () => goToSlide(activeIndex - 1, { userTriggered: true, updateHash: true }));
  nextButton?.addEventListener("click", () => goToSlide(activeIndex + 1, { userTriggered: true, updateHash: true }));

  desktopMedia.addEventListener("change", syncMode);
  window.addEventListener("resize", () => {
    if (isDesktopSlider) {
      applySlideTransform();
    }
  });
  window.addEventListener("keydown", handleKeyboard);
  window.addEventListener("hashchange", handleHashChange);

  document.addEventListener("click", (event) => {
    if (isDesktopSlider || !sidebar || !menuToggle) {
      return;
    }

    const clickedInside = sidebar.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInside) {
      closeSidebar();
    }
  });
}

init();
