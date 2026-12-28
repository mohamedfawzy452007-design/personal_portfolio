document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const mainNav = document.getElementById("mainNav");
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  // 2. Dark / Light Mode Toggle with localStorage
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    if (themeToggle) themeToggle.querySelector(".theme-icon").textContent = "☀️";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
      themeToggle.querySelector(".theme-icon").textContent = isLight ? "☀️" : "🌙";
    });
  }

  // 3. Animated Counters (Home Page)
  const counters = document.querySelectorAll(".counter");
  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const updateCounter = () => {
      count += step;
      if (count < target) {
        counter.textContent = count;
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    updateCounter();
  });

  // 4. Tabs (About Page)
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      const activeContent = document.getElementById(`tab-${target}`);
      if (activeContent) activeContent.classList.add("active");
    });
  });

  // 5. Live Project Filtering (Projects Page)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 6. Contact Form Validation (Contact Page)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const subjectError = document.getElementById("subjectError");
      const messageError = document.getElementById("messageError");
      const formSuccess = document.getElementById("formSuccess");

      nameError.textContent = "";
      emailError.textContent = "";
      subjectError.textContent = "";
      messageError.textContent = "";
      formSuccess.hidden = true;

      if (fullName.length < 3) {
        nameError.textContent = "يرجى إدخال الاسم الكامل (3 أحرف على الأقل).";
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        emailError.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
        isValid = false;
      }

      if (subject.length < 3) {
        subjectError.textContent = "يرجى كتابة موضوع الرسالة.";
        isValid = false;
      }

      if (message.length < 10) {
        messageError.textContent = "يجب أن تحتوي الرسالة على 10 أحرف على الأقل.";
        isValid = false;
      }

      if (isValid) {
        formSuccess.hidden = false;
        contactForm.reset();
      }
    });
  }
});
