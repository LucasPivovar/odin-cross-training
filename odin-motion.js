/* ==========================================================================
   ODIN CROSS TRAINING — Motion & Interactions (GSAP + Vanilla JS)
   ========================================================================== */

(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const WA_NUMBER = "5541988618377";

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Abrir menu" : "Fechar menu");
      mobileMenu.hidden = expanded;

      if (!expanded && !reducedMotion.matches && window.gsap) {
        gsap.fromTo(
          mobileMenu.querySelectorAll(".mobile-nav > a, .mobile-actions"),
          { y: -10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, stagger: 0.045, ease: "power3.out" }
        );
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.matchMedia("(min-width: 821px)").addEventListener("change", (event) => {
      if (event.matches) closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll State, Scroll Progress Rail & Active Nav Tracking
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 28);
    }

    // Active section indicator
    const offset = scrollTop + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     3. Interactive Modality Tabs (Cross Training / Treinamento Híbrido)
     ------------------------------------------------------------------------ */
  const tabs = Array.from(document.querySelectorAll(".modality-tab"));
  const panels = Array.from(document.querySelectorAll(".modality-panel"));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("aria-controls");
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));

      panels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.hidden = !isMatch;
        if (isMatch && !reducedMotion.matches && window.gsap) {
          gsap.fromTo(
            panel,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" }
          );
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Bento Gallery Lightbox (<dialog>)
     ------------------------------------------------------------------------ */
  const galleryTiles = Array.from(document.querySelectorAll(".gallery-tile"));
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && galleryTiles.length > 0) {
    let activeIndex = 0;

    const galleryData = galleryTiles.map((tile) => {
      const img = tile.querySelector("img");
      const title = tile.querySelector(".gallery-tile__title");
      return {
        src: img?.getAttribute("src") || "",
        alt: img?.getAttribute("alt") || "",
        title: title?.textContent?.trim() || "Odin Cross Training",
      };
    });

    const renderLightbox = (index) => {
      activeIndex = (index + galleryData.length) % galleryData.length;
      const item = galleryData[activeIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      lightboxCaption.textContent = `${item.title} (${activeIndex + 1}/${galleryData.length})`;
    };

    const openLightbox = (index) => {
      renderLightbox(index);
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    };

    const closeLightbox = () => {
      if (typeof lightbox.close === "function") {
        lightbox.close();
      } else {
        lightbox.removeAttribute("open");
      }
    };

    galleryTiles.forEach((tile, idx) => {
      tile.addEventListener("click", () => openLightbox(idx));
      tile.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lightboxPrev?.addEventListener("click", () => renderLightbox(activeIndex - 1));
    lightboxNext?.addEventListener("click", () => renderLightbox(activeIndex + 1));
    lightboxClose?.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") renderLightbox(activeIndex - 1);
      if (event.key === "ArrowRight") renderLightbox(activeIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Interest Chips -> WhatsApp CTA Link
     ------------------------------------------------------------------------ */
  const interestChips = Array.from(document.querySelectorAll(".interest-chip"));
  const dynamicWaBtn = document.getElementById("dynamic-wa-btn");

  if (interestChips.length > 0 && dynamicWaBtn) {
    interestChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        interestChips.forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");
        const message = chip.dataset.msg || "Olá! Quero conhecer a Odin Cross Training e saber os planos.";
        dynamicWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Contact WhatsApp Message Builder Form
     ------------------------------------------------------------------------ */
  const waForm = document.getElementById("odin-whatsapp-form");
  const feedbackEl = document.getElementById("contact-feedback");

  if (waForm && feedbackEl) {
    const nameInput = document.getElementById("contact-name");
    const topicSelect = document.getElementById("contact-topic");
    const periodSelect = document.getElementById("contact-period");

    waForm.addEventListener("input", () => {
      nameInput.setCustomValidity("");
      feedbackEl.hidden = true;
      feedbackEl.replaceChildren();
    });

    waForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      if (name.length < 2) {
        nameInput.setCustomValidity("Informe seu nome para preparar a mensagem.");
        nameInput.reportValidity();
        return;
      }

      const topic = topicSelect.value;
      const period = periodSelect.value;
      const text = `Olá, equipe Odin Cross Training! Meu nome é ${name}. Tenho interesse em: ${topic}. Período preferido: ${period}.`;
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Abrir conversa no WhatsApp ↗";

      feedbackEl.replaceChildren(
        document.createTextNode("Mensagem pronta para envio para (41) 98861-8377."),
        document.createElement("br"),
        link
      );
      feedbackEl.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     7. Warm Orange Spotlight Hover on Architectural Cards
     ------------------------------------------------------------------------ */
  if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. GSAP + ScrollTrigger Animations (Industrial & Nordic Motion System)
     ------------------------------------------------------------------------ */
  if (!reducedMotion.matches && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Kinetic Entrance
    const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
    heroTl
      .from(".hero-line", { yPercent: 112, duration: 0.85, stagger: 0.12 }, 0.08)
      .from(".hero-anim", { y: 20, opacity: 0, duration: 0.72, stagger: 0.1 }, 0.22)
      .from(".hero-emblem-anim", { y: 24, opacity: 0, scale: 0.94, duration: 0.9 }, 0.18);

    // Hero Background Subtle Parallax Scrub
    const heroImg = document.getElementById("hero-parallax-img");
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 8,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Pillar Rule Horizontal Draw
    gsap.utils.toArray(".reveal-line").forEach((line) => {
      gsap.from(line, {
        scaleX: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: line,
          start: "top 88%",
          once: true,
        },
      });
    });

    // Clip-Path Industrial Image Wipes
    gsap.utils.toArray(".reveal-wipe").forEach((box, idx) => {
      const innerImg = box.querySelector("img");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: box,
          start: "top 86%",
          once: true,
        },
      });

      tl.fromTo(
        box,
        { clipPath: "inset(14% 0% 0% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.82,
          delay: (idx % 3) * 0.08,
          ease: "power3.out",
        }
      );

      if (innerImg) {
        tl.from(
          innerImg,
          { scale: 1.09, duration: 0.95, ease: "power2.out" },
          "<"
        );
      }
    });

    // Crisp Vertical Reveals
    gsap.utils.toArray(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  }
})();
