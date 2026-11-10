const menuTrack = document.querySelector("#menu-track");
const previousMenuButton = document.querySelector(".menu-previous");
const nextMenuButton = document.querySelector(".menu-next");
const menuCount = document.querySelector(".menu-count");
const reviewTrack = document.querySelector("#review-track");
const previousReviewButton = document.querySelector(".review-previous");
const nextReviewButton = document.querySelector(".review-next");
const reviewCount = document.querySelector(".review-count");
const galleryLightbox = document.querySelector("#gallery-lightbox");

const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  const themedSections = [
    [".hero", "hero"],
    [".menu-section", "menu"],
    [".gallery-panel", "gallery"],
    [".story-rail", "story"],
    [".location-panel", "location"],
    [".reservation-panel", "reservation"],
    [".site-footer", "footer"],
  ];

  let animationFrame = 0;
  const updateHeaderTheme = () => {
    animationFrame = 0;
    const element = document.elementFromPoint(
      window.innerWidth * 0.25,
      window.innerHeight * 0.5,
    );
    const activeSection = element && themedSections.find(([selector]) =>
      element.closest(selector),
    );

    if (activeSection) {
      siteHeader.dataset.theme = activeSection[1];
    }
  };

  const scheduleHeaderThemeUpdate = () => {
    if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(updateHeaderTheme);
    }
  };

  window.addEventListener("scroll", scheduleHeaderThemeUpdate, { passive: true });
  window.addEventListener("resize", scheduleHeaderThemeUpdate);
  updateHeaderTheme();
}

if (menuTrack && previousMenuButton && nextMenuButton && menuCount) {
  const menuSlides = [...menuTrack.querySelectorAll(".menu-slide")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const updateMenuControls = () => {
    const activeIndex = Math.min(
      menuSlides.length - 1,
      Math.round(menuTrack.scrollLeft / menuTrack.clientWidth),
    );

    previousMenuButton.disabled = activeIndex === 0;
    nextMenuButton.disabled = activeIndex === menuSlides.length - 1;
    menuCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(menuSlides.length).padStart(2, "0")}`;
  };

  const showMenuSlide = (index) => {
    const slide = menuSlides[index];
    const trackBounds = menuTrack.getBoundingClientRect();
    const slideBounds = slide.getBoundingClientRect();

    menuTrack.scrollTo({
      left: menuTrack.scrollLeft + slideBounds.left - trackBounds.left,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  };

  previousMenuButton.addEventListener("click", () => {
    const activeIndex = Math.round(menuTrack.scrollLeft / menuTrack.clientWidth);
    showMenuSlide(Math.max(0, activeIndex - 1));
  });

  nextMenuButton.addEventListener("click", () => {
    const activeIndex = Math.round(menuTrack.scrollLeft / menuTrack.clientWidth);
    showMenuSlide(Math.min(menuSlides.length - 1, activeIndex + 1));
  });

  menuTrack.addEventListener("scroll", updateMenuControls, { passive: true });
  window.addEventListener("resize", updateMenuControls);
  menuTrack.scrollLeft = 0;
  updateMenuControls();
}

if (reviewTrack && previousReviewButton && nextReviewButton && reviewCount) {
  const reviewSlides = [...reviewTrack.querySelectorAll(".review-slide")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const autoplayDelay = 6000;
  let autoplayTimer;
  let hoverPaused = false;
  let focusPaused = false;

  const updateReviewControls = () => {
    const activeIndex = Math.min(reviewSlides.length - 1, Math.round(reviewTrack.scrollLeft / reviewTrack.clientWidth));
    reviewCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(reviewSlides.length).padStart(2, "0")}`;
  };

  const showReview = (index) => {
    reviewTrack.scrollTo({
      left: ((index + reviewSlides.length) % reviewSlides.length) * reviewTrack.clientWidth,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  };

  const advanceReview = () => {
    const activeIndex = Math.round(reviewTrack.scrollLeft / reviewTrack.clientWidth);
    showReview(activeIndex + 1);
  };

  const stopAutoplay = () => window.clearInterval(autoplayTimer);
  const startAutoplay = () => {
    stopAutoplay();
    if (!reducedMotion.matches && !hoverPaused && !focusPaused && !document.hidden) {
      autoplayTimer = window.setInterval(advanceReview, autoplayDelay);
    }
  };

  previousReviewButton.addEventListener("click", () => {
    const activeIndex = Math.round(reviewTrack.scrollLeft / reviewTrack.clientWidth);
    showReview(activeIndex - 1);
    startAutoplay();
  });

  nextReviewButton.addEventListener("click", () => {
    advanceReview();
    startAutoplay();
  });

  reviewTrack.addEventListener("scroll", updateReviewControls, { passive: true });
  window.addEventListener("resize", updateReviewControls);
  reviewTrack.addEventListener("mouseenter", () => {
    hoverPaused = true;
    stopAutoplay();
  });
  reviewTrack.addEventListener("mouseleave", () => {
    hoverPaused = false;
    startAutoplay();
  });
  reviewTrack.addEventListener("focusin", () => {
    focusPaused = true;
    stopAutoplay();
  });
  reviewTrack.addEventListener("focusout", () => {
    focusPaused = false;
    startAutoplay();
  });
  document.addEventListener("visibilitychange", startAutoplay);
  reviewTrack.scrollLeft = 0;
  updateReviewControls();
  startAutoplay();
}

if (galleryLightbox instanceof HTMLDialogElement) {
  const lightboxImage = galleryLightbox.querySelector("img");
  const lightboxCaption = galleryLightbox.querySelector(".gallery-lightbox-caption");
  const closeButton = galleryLightbox.querySelector(".gallery-lightbox-close");
  const gallery = document.querySelector(".gallery-grid");

  if (lightboxImage && lightboxCaption && closeButton && gallery) {
    gallery.addEventListener("click", (event) => {
      const button = event.target.closest(".gallery-image");
      const image = button?.querySelector("img");
      if (!image) return;

      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = image.alt;
      galleryLightbox.showModal();
      closeButton.focus();
    });

    closeButton.addEventListener("click", () => galleryLightbox.close());
    galleryLightbox.addEventListener("click", (event) => {
      if (event.target === galleryLightbox) galleryLightbox.close();
    });
    galleryLightbox.addEventListener("close", () => {
      lightboxImage.removeAttribute("src");
    });
  }
}
