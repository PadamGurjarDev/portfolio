/**
 * Padam Chhalotre — Portfolio Interactions
 */
(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const toastEl = document.getElementById("toast");

  /* --------------------------------------------------------------------------
     Toast Helper
  -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  /* --------------------------------------------------------------------------
     Theme & Palette Persistence
  -------------------------------------------------------------------------- */
  const savedTheme = localStorage.getItem("pc-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("pc-portfolio-theme", next);
  });

  const paletteDots = document.querySelectorAll(".palette-dot");
  const validPalettes = new Set(["aurora", "cobalt", "emerald", "coral"]);

  function applyPalette(palette) {
    if (!validPalettes.has(palette)) return;
    root.setAttribute("data-palette", palette);
    paletteDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.palette === palette);
    });
    localStorage.setItem("pc-portfolio-palette-v2", palette);
  }

  const savedPalette = localStorage.getItem("pc-portfolio-palette-v2");
  if (savedPalette && validPalettes.has(savedPalette)) {
    applyPalette(savedPalette);
  }

  paletteDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      applyPalette(dot.dataset.palette);
    });
  });

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
  -------------------------------------------------------------------------- */
  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  mobileNav?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setMobileMenu(false));
  });

  /* --------------------------------------------------------------------------
     Card Spotlight Tracking
  -------------------------------------------------------------------------- */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  /* --------------------------------------------------------------------------
     Portfolio Filtering
  -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const featuredGroup = document.getElementById("featuredGroup");
  const clientGroup = document.getElementById("clientGroup");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (filter === "all") {
        featuredGroup?.classList.remove("is-hidden");
        clientGroup?.classList.remove("is-hidden");
      } else if (filter === "featured") {
        featuredGroup?.classList.remove("is-hidden");
        clientGroup?.classList.add("is-hidden");
      } else if (filter === "client") {
        featuredGroup?.classList.add("is-hidden");
        clientGroup?.classList.remove("is-hidden");
      }
    });
  });

  /* --------------------------------------------------------------------------
     Scroll Reveal & Active Nav Link Highlighting
  -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add("is-visible");
            }, delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------------------------
     Copy Contact Details
  -------------------------------------------------------------------------- */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        showToast(`Copied ${value} to clipboard`);
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        showToast(`Value: ${value}`);
      }
    });
  });

  /* --------------------------------------------------------------------------
     Printable Resume Modal
  -------------------------------------------------------------------------- */
  const resumeModal = document.getElementById("resumeModal");
  const openModalTriggers = [
    document.getElementById("openResumeBtn"),
    document.getElementById("openResumeBtnMobile"),
    document.getElementById("heroResumeBtn"),
    document.getElementById("printBiodataBtn"),
  ];
  const closeResumeBtn = document.getElementById("closeResumeBtn");
  const modalPrintBtn = document.getElementById("modalPrintBtn");

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeResumeBtn?.focus();
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
  }

  openModalTriggers.forEach((btn) => btn?.addEventListener("click", openResumeModal));
  closeResumeBtn?.addEventListener("click", closeResumeModal);

  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal && !resumeModal.hidden) {
      closeResumeModal();
    }
  });

  modalPrintBtn?.addEventListener("click", () => {
    window.print();
  });

  /* --------------------------------------------------------------------------
     Website Homepage Preview Modal
  -------------------------------------------------------------------------- */
  const previewModal = document.getElementById("previewModal");
  const previewModalTitle = document.getElementById("previewModalTitle");
  const previewModalUrl = document.getElementById("previewModalUrl");
  const previewModalImg = document.getElementById("previewModalImg");
  const previewVisitBtn = document.getElementById("previewVisitBtn");
  const previewCounter = document.getElementById("previewCounter");
  const previewPrevBtn = document.getElementById("previewPrevBtn");
  const previewNextBtn = document.getElementById("previewNextBtn");
  const closePreviewBtn = document.getElementById("closePreviewBtn");

  // Build unique ordered list of captured site previews
  const previewItems = [];
  const seenPreviewSrc = new Set();
  document.querySelectorAll("[data-preview-src]").forEach((el) => {
    const src = el.dataset.previewSrc;
    if (src && !seenPreviewSrc.has(src)) {
      seenPreviewSrc.add(src);
      previewItems.push({
        src,
        title: el.dataset.previewTitle || "Website Preview",
        url: el.dataset.previewUrl || "#",
      });
    }
  });

  const previewStage = previewModal?.querySelector(".preview-modal-stage");
  let currentPreviewIndex = 0;

  function renderPreview(index) {
    if (!previewItems.length || !previewModalImg) return;
    currentPreviewIndex = (index + previewItems.length) % previewItems.length;
    const item = previewItems[currentPreviewIndex];
    previewModalImg.src = item.src;
    previewModalImg.alt = `${item.title} homepage preview`;
    if (previewStage) previewStage.scrollTop = 0;
    if (previewModalTitle) previewModalTitle.textContent = item.title;
    if (previewModalUrl) previewModalUrl.textContent = item.url.replace(/^https?:\/\//, "");
    if (previewVisitBtn) previewVisitBtn.href = item.url;
    if (previewCounter) previewCounter.textContent = `${currentPreviewIndex + 1} / ${previewItems.length}`;
  }

  function openPreviewBySrc(src) {
    if (!previewModal) return;
    const idx = previewItems.findIndex((item) => item.src === src);
    renderPreview(idx >= 0 ? idx : 0);
    previewModal.hidden = false;
    document.body.style.overflow = "hidden";
    closePreviewBtn?.focus();
  }

  function closePreviewModal() {
    if (!previewModal) return;
    previewModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-preview-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPreviewBySrc(btn.dataset.previewSrc);
    });
  });

  previewPrevBtn?.addEventListener("click", () => renderPreview(currentPreviewIndex - 1));
  previewNextBtn?.addEventListener("click", () => renderPreview(currentPreviewIndex + 1));
  closePreviewBtn?.addEventListener("click", closePreviewModal);

  previewModal?.addEventListener("click", (e) => {
    if (e.target === previewModal) closePreviewModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!previewModal || previewModal.hidden) return;
    if (e.key === "Escape") closePreviewModal();
    if (e.key === "ArrowLeft") renderPreview(currentPreviewIndex - 1);
    if (e.key === "ArrowRight") renderPreview(currentPreviewIndex + 1);
  });

  /* --------------------------------------------------------------------------
     Contact Form -> Mailto Inquiry
  -------------------------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim();
    const email = document.getElementById("senderEmail")?.value.trim();
    const scope = document.getElementById("projectType")?.value;
    const message = document.getElementById("projectMessage")?.value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in your name, email, and project details.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry: ${scope} — ${name}`);
    const body = encodeURIComponent(
      `Hi Padam,\n\nName: ${name}\nEmail: ${email}\nProject Scope: ${scope}\n\nDetails:\n${message}\n`
    );

    window.location.href = `mailto:padamchhalotre@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client with the pre-filled inquiry...");
  });

  /* --------------------------------------------------------------------------
     Footer Year
  -------------------------------------------------------------------------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
