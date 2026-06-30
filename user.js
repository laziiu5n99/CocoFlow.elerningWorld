// User Dashboard Scripts
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// Set topbar shadow on scroll
function setTopbarShadow() {
  const topbar = qs("#topbar");
  if (!topbar) return;
  const scrolled = window.scrollY > 6;
  topbar.classList.toggle("is-scrolled", scrolled);
}

// Initialize carousel navigation
function initCarouselNav() {
  const rows = qsa(".row[data-row]");
  
  rows.forEach((row) => {
    const viewport = qs(".row__viewport", row);
    const leftNav = qs(".row__nav--left", row);
    const rightNav = qs(".row__nav--right", row);

    if (!viewport || !leftNav || !rightNav) return;

    function updateNavState() {
      const canScrollLeft = viewport.scrollLeft > 0;
      const canScrollRight = viewport.scrollLeft < (viewport.scrollWidth - viewport.clientWidth - 10);
      
      leftNav.disabled = !canScrollLeft;
      rightNav.disabled = !canScrollRight;
    }

    leftNav.addEventListener("click", () => {
      viewport.scrollBy({ left: -320, behavior: "smooth" });
    });

    rightNav.addEventListener("click", () => {
      viewport.scrollBy({ left: 320, behavior: "smooth" });
    });

    viewport.addEventListener("scroll", updateNavState);
    window.addEventListener("resize", updateNavState);
    
    updateNavState();
  });
}

// Toast notification
function toast(message) {
  const el = qs("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-show");
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => el.classList.remove("is-show"), 1400);
}

// Load More functionality
function initLoadMore() {
  const loadMoreBtns = qsa(".load-more-btn");
  
  loadMoreBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toast("Loading more courses...");
      // Simulate loading delay
      btn.disabled = true;
      setTimeout(() => {
        btn.disabled = false;
        toast("More courses loaded!");
      }, 1500);
    });
  });
}

// Initialize Continue Learning buttons
function initContinueLearnBtn() {
  const continueBtns = qsa(".btn--secondary");
  
  continueBtns.forEach((btn) => {
    if (btn.textContent.includes("Continue") || btn.textContent.includes("View")) {
      btn.addEventListener("click", () => {
        const courseTitle = btn.closest(".progress-card, .completed-card, .recommended-card")?.querySelector(".progress-card__title, .completed-card__title, .recommended-card__title")?.textContent || "Course";
        toast(`Opening: ${courseTitle}`);
      });
    }
  });
}

// Initialize all features
function initDashboard() {
  setTopbarShadow();
  initCarouselNav();
  initLoadMore();
  initContinueLearnBtn();
}

// Event listeners
window.addEventListener("scroll", setTopbarShadow);
document.addEventListener("DOMContentLoaded", initDashboard);

// Expose toast globally
window.toast = toast;
