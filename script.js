/* ═══════════════════════════════════════════════
   KESHAV GOKUL. K — Portfolio Script v2
   GSAP + ScrollTrigger | Cinematic Cyberpunk
   ═══════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── GSAP SETUP ─────────────────────────────── */
  gsap.registerPlugin(ScrollTrigger);

  const ease     = "power3.inOut";
  const easeOut  = "power3.out";
  const easeIn   = "power3.in";

  /* ── INITIAL GSAP STATES ────────────────────── */
  gsap.set("#aboutHeading",     { x: -80,  opacity: 0 });
  gsap.set("#aboutContent",     { y: 40,   opacity: 0 });
  gsap.set("#aboutStats",       { x: 40,   opacity: 0 });
  gsap.set("#skillsHeading",    { y: -30,  opacity: 0 });
  gsap.set("#projectsHeading",  { x: -50,  opacity: 0 });
  gsap.set(".contact__title",   { y: 40,   opacity: 0 });
  gsap.set("#contactPanel",     { y: 40,   opacity: 0 });
  gsap.set(".skill-card",       { y: 50,   opacity: 0 });
  gsap.set(".project-card",     { y: 40,   opacity: 0 });

  /* ── CUSTOM CURSOR ──────────────────────────── */
  const cursor = document.getElementById("cursor");
  const trail  = document.getElementById("cursorTrail");
  let mx = 0, my = 0, tx = 0, ty = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    gsap.to(cursor, { x: mx, y: my, duration: 0.06, ease: "none" });
  });

  (function trailLoop() {
    tx += (mx - tx) * 0.10;
    ty += (my - ty) * 0.10;
    gsap.set(trail, { x: tx, y: ty });
    requestAnimationFrame(trailLoop);
  })();

  document.querySelectorAll("a, .skill-card, .project-card, .contact-btn, .stat-card").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursor, { scale: 2.5, duration: 0.3, ease: easeOut });
      gsap.to(trail,  { scale: 1.6, opacity: 0.4, borderColor: "rgba(0,240,255,0.6)", duration: 0.3, ease: easeOut });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(cursor, { scale: 1, duration: 0.3, ease: easeOut });
      gsap.to(trail,  { scale: 1, opacity: 1, borderColor: "rgba(143,92,255,0.4)", duration: 0.3, ease: easeOut });
    });
  });

  /* ── NAV ENTRANCE ───────────────────────────── */
  gsap.to("#nav", { y: 0, opacity: 1, duration: 1.0, ease: easeOut, delay: 1.0 });

  /* ── HERO ENTRANCE ──────────────────────────── */
  const heroTl = gsap.timeline({ delay: 0.2 });
  heroTl
    .to(".hero__eyebrow",    { opacity: 1, y: 0, duration: 0.9, ease: easeOut })
    .to("#heroName",         { opacity: 1, y: 0, duration: 1.1, ease: ease },     "-=0.5")
    .to("#heroTitle",        { opacity: 1, y: 0, duration: 0.8, ease: easeOut },  "-=0.55")
    .to("#heroSubLine",      { opacity: 1, y: 0, duration: 0.8, ease: easeOut },  "-=0.5")
    .to("#heroGlass",        { opacity: 1, y: 0, duration: 1.0, ease: ease },     "-=0.4")
    .to("#heroScrollHint",   { opacity: 1, duration: 0.6, ease: easeOut },         "-=0.2")
    .to(".corner-mark",      { opacity: 1, duration: 0.5, stagger: 0.08, ease: easeOut }, "-=0.4");

  /* ── HERO SCROLL ANIMATION (pinned + scrub) ─── */
  const heroScrollTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
    }
  });
  heroScrollTl
    .to("#heroName",         { scale: 0.70, y: -70, opacity: 0.2, ease: ease }, 0)
    .to("#heroTitle",        { y: -40, opacity: 0, ease: ease }, 0)
    .to(".hero__eyebrow",    { y: -25, opacity: 0, ease: ease }, 0)
    .to("#heroSubLine",      { y: -20, opacity: 0, ease: ease }, 0)
    .to("#heroGlass",        { y: -50, opacity: 0, ease: ease }, 0)
    .to(".hero__scroll-hint",{ opacity: 0, ease: ease }, 0)
    .to(".corner-mark",      { opacity: 0, ease: ease }, 0)
    .to("#bgGlow1",          { x: 120, y: 80, scale: 1.3, ease: "none" }, 0)
    .to("#bgGlow2",          { x: -90, y: -70, scale: 1.2, ease: "none" }, 0);

  /* ── CITY BG PARALLAX (0.3x scroll speed) ────── */
  gsap.to("#cityBg", {
    y: () => document.body.scrollHeight * 0.15,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
    }
  });

  /* ── BG GLOW 3 PARALLAX (0.5x scroll speed) ─── */
  gsap.to("#bgGlow3", {
    y: () => document.body.scrollHeight * 0.08,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
    }
  });

  /* ── BG GRADIENT PARALLAX (0.2x) ─────────────── */
  gsap.to("#bgGradient", {
    y: () => document.body.scrollHeight * 0.05,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 2,
    }
  });

  /* ── ABOUT SECTION ──────────────────────────── */
  ScrollTrigger.create({
    trigger: "#about",
    start: "top top",
    end: "+=100%",
    scrub: 1,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
  });

  const aboutTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#about",
      start: "top 70%",
      end: "top 15%",
      scrub: 1,
    }
  });
  aboutTl
    .to("#aboutHeading", { x: 0, opacity: 1, duration: 1, ease: ease }, 0)
    .to("#aboutContent", { y: 0, opacity: 1, duration: 1, ease: ease }, 0.12)
    .to("#aboutStats",   { x: 0, opacity: 1, duration: 0.9, ease: ease }, 0.22);

  /* ── SKILLS SECTION ─────────────────────────── */
  ScrollTrigger.create({
    trigger: "#skills",
    start: "top top",
    end: "+=120%",
    scrub: 1,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
  });

  gsap.to("#skillsHeading", {
    opacity: 1, y: 0, duration: 1, ease: ease,
    scrollTrigger: { trigger: "#skills", start: "top 68%", end: "top 28%", scrub: 1 }
  });
  gsap.to("#skillsSub", {
    opacity: 1, duration: 0.8, ease: easeOut,
    scrollTrigger: { trigger: "#skills", start: "top 62%", end: "top 22%", scrub: 1 }
  });

  document.querySelectorAll(".skill-card").forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, duration: 1, ease: easeOut,
      scrollTrigger: {
        trigger: "#skillsGrid",
        start: "top 78%",
        end: `top ${48 - i * 3}%`,
        scrub: 1,
      },
    });
  });

  /* ── PROJECTS SECTION ───────────────────────── */
  ScrollTrigger.create({
    trigger: "#projects",
    start: "top top",
    end: "+=140%",
    scrub: 1,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
  });

  gsap.to("#projectsHeading", {
    x: 0, opacity: 1, duration: 1, ease: ease,
    scrollTrigger: { trigger: "#projects", start: "top 68%", end: "top 28%", scrub: 1 }
  });

  document.querySelectorAll(".project-card").forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, duration: 1, ease: ease,
      scrollTrigger: {
        trigger: "#projectsGrid",
        start: "top 78%",
        end: `top ${42 - i * 8}%`,
        scrub: 1,
      },
    });
  });

  /* 3D TILT on project cards */
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width  / 2)) / (r.width  / 2);
      const dy = (e.clientY - (r.top  + r.height / 2)) / (r.height / 2);
      gsap.to(card, {
        rotateY: dx * 5, rotateX: -dy * 2.5,
        transformPerspective: 1400, duration: 0.5, ease: "power2.out"
      });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.9, ease: ease });
    });
  });

  /* ── CONTACT SECTION ────────────────────────── */
  const contactTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#contact",
      start: "top 68%",
      end: "top 18%",
      scrub: 1,
    }
  });
  contactTl
    .to(".contact__title", { y: 0, opacity: 1, duration: 1, ease: ease }, 0)
    .to("#contactPanel",   { y: 0, opacity: 1, duration: 1, ease: ease }, 0.15);

  /* ── SKILL CARD RADIAL HOVER GLOW ────────────── */
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width)  * 100;
      const y = ((e.clientY - r.top)  / r.height) * 100;
      const glow = card.querySelector(".skill-card__glow");
      if (glow) glow.style.background =
        `radial-gradient(ellipse at ${x}% ${y}%, rgba(0,240,255,0.12) 0%, transparent 65%)`;
    });
  });

  /* ── CONTACT BUTTON RIPPLE ───────────────────── */
  document.querySelectorAll(".contact-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      ripple.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none; z-index:10;
        background: rgba(255,255,255,0.12);
        width:8px; height:8px;
        left:${e.offsetX - 4}px; top:${e.offsetY - 4}px;
      `;
      this.appendChild(ripple);
      gsap.to(ripple, {
        scale: 35, opacity: 0, duration: 0.75, ease: "power2.out",
        onComplete: () => ripple.remove()
      });
    });
  });

  /* ── SMOOTH ANCHOR NAV ───────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY;
      gsap.to(window, { scrollTo: y, duration: 1.5, ease: ease });
    });
  });

  /* ── GRID OVERLAY PARALLAX ───────────────────── */
  gsap.to(".grid-overlay", {
    backgroundPosition: "0 200px",
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 3,
    }
  });

  /* ── REFRESH ON LOAD ─────────────────────────── */
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

})();
