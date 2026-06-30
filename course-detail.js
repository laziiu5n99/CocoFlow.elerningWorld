/**
 * Course Detail Page Interactions
 * Handles tabs, carousel navigation, and smooth scrolling
 */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initCarousels();
  initRowNavigation();
});

/**
 * Initialize tab functionality
 */
function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.target;
      activateTab(tab, targetId, tabs, panels);
    });

    // Keyboard navigation (optional)
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tab.click();
      }
    });
  });
}

/**
 * Activate a specific tab and its panel
 */
function activateTab(activeTab, targetId, tabs, panels) {
  tabs.forEach((btn) => btn.classList.remove('is-active'));
  panels.forEach((panel) => panel.classList.remove('is-active'));

  activeTab.classList.add('is-active');
  activeTab.setAttribute('aria-selected', 'true');

  const targetPanel = document.getElementById(targetId);
  if (targetPanel) {
    targetPanel.classList.add('is-active');
  }
}

/**
 * Initialize carousel navigation for testimonials and similar courses
 */
function initCarousels() {
  // Testimonials carousel
  const testimonialViewport = document.getElementById('testimonialViewport');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');

  if (testimonialViewport && testimonialPrev && testimonialNext) {
    const scrollAmount = 360;
    const updateNavButtons = () => {
      const { scrollLeft, scrollWidth, clientWidth } = testimonialViewport;
      testimonialPrev.disabled = scrollLeft <= 0;
      testimonialNext.disabled = scrollLeft >= scrollWidth - clientWidth - 10;
    };

    testimonialPrev.addEventListener('click', () => {
      testimonialViewport.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setTimeout(updateNavButtons, 300);
    });

    testimonialNext.addEventListener('click', () => {
      testimonialViewport.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(updateNavButtons, 300);
    });

    testimonialViewport.addEventListener('scroll', updateNavButtons);
    updateNavButtons();
  }

  // Similar courses carousel
  const similarCoursesViewport = document.querySelector('[data-row-viewport]');
  if (similarCoursesViewport) {
    const container = similarCoursesViewport.closest('[data-row]');
    if (container) {
      const prevBtn = container.querySelector('[data-row-nav="-1"]');
      const nextBtn = container.querySelector('[data-row-nav="1"]');

      if (prevBtn && nextBtn) {
        const scrollAmount = 360;
        const updateNavButtons = () => {
          const { scrollLeft, scrollWidth, clientWidth } = similarCoursesViewport;
          prevBtn.disabled = scrollLeft <= 0;
          nextBtn.disabled = scrollLeft >= scrollWidth - clientWidth - 10;
        };

        prevBtn.addEventListener('click', () => {
          similarCoursesViewport.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
          setTimeout(updateNavButtons, 300);
        });

        nextBtn.addEventListener('click', () => {
          similarCoursesViewport.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          setTimeout(updateNavButtons, 300);
        });

        similarCoursesViewport.addEventListener('scroll', updateNavButtons);
        updateNavButtons();
      }
    }
  }
}

/**
 * Generic row navigation handler
 */
function initRowNavigation() {
  document.querySelectorAll('[data-row]').forEach((rowContainer) => {
    const viewport = rowContainer.querySelector('[data-row-viewport]');
    if (!viewport) return;

    const navButtons = rowContainer.querySelectorAll('[data-row-nav]');
    if (navButtons.length === 0) return;

    const scrollAmount = 360;
    let isScrolling = false;

    const updateButtonStates = () => {
      const { scrollLeft, scrollWidth, clientWidth } = viewport;
      navButtons.forEach((btn) => {
        const direction = parseInt(btn.dataset.rowNav);
        if (direction === -1) {
          btn.disabled = scrollLeft <= 10;
        } else if (direction === 1) {
          btn.disabled = scrollLeft >= scrollWidth - clientWidth - 10;
        }
      });
    };

    navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isScrolling) return;
        isScrolling = true;

        const direction = parseInt(btn.dataset.rowNav);
        viewport.scrollBy({
          left: direction * scrollAmount,
          behavior: 'smooth',
        });

        setTimeout(() => {
          isScrolling = false;
          updateButtonStates();
        }, 500);
      });
    });

    viewport.addEventListener('scroll', updateButtonStates);
    updateButtonStates();
  });
}

/**
 * Utility: Smooth scroll to section
 */
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Export for external use
 */
window.CourseDetail = {
  scrollToSection,
};
