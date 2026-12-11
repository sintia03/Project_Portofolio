document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile menu toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav__link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show-menu");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("show-menu");
      });
    });
  }

  // 2. Typing Effect di Hero
  const typingEl = document.getElementById("typing-text");
  const roles = [
    "Antarmuka Web Modern.",
    "Desain UI/UX Responsif.",
    "Sistem Informasi Interaktif.",
    "Kode Front-End yang Bersih.",
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingEl) return;
    const currentWord = roles[roleIdx];

    if (isDeleting) {
      typingEl.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typingEl.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIdx === currentWord.length) {
      speed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 350;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  // 3. Cursor Glow Follow
  const cursorGlow = document.getElementById("cursor-glow");
  if (cursorGlow) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // 4. 3D Tilt Effect untuk Kartu & Foto
  const tiltCards = document.querySelectorAll(".tilt-card");
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
  });

  // 5. Scroll Reveal Animation (IntersectionObserver)
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 },
  );
  reveals.forEach((el) => revealObserver.observe(el));

  // 6. Scroll Progress Bar & Active Navbar Link
  const sections = document.querySelectorAll("section[id]");
  const progressBar = document.getElementById("scroll-progress");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;

    // Progress bar
    if (progressBar) {
      const winScroll = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = `${scrolled}%`;
    }

    // Active link
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const link = document.querySelector(`.nav__menu a[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((l) => l.classList.remove("active-link"));
          link.classList.add("active-link");
        }
      }
    });
  });

  // 7. Project filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hide");
          card.classList.add("active");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });

  // 8. Project detail modal
  const modal = document.getElementById("project-modal");
  const backdrop = document.getElementById("modal-backdrop");
  const closeBtn = document.getElementById("modal-close");
  const detailBtns = document.querySelectorAll(".detail-btn");

  detailBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("modal-cat").textContent = btn.dataset.cat;
      document.getElementById("modal-title").textContent = btn.dataset.title;
      document.getElementById("modal-desc").textContent = btn.dataset.desc;
      document.getElementById("modal-stack").textContent = btn.dataset.stack;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (backdrop) backdrop.addEventListener("click", closeModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // 9. Contact form
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      status.textContent = `Terima kasih, ${name}! Pesan Anda sudah terkirim.`;
      form.reset();
    });
  }
});
