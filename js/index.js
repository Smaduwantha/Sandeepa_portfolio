const menuBtn = document.getElementById("menuBtn"),
        navLinks = document.getElementById("navLinks");
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.textContent = open ? "✕" : "☰";
      });
      navLinks.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.textContent = "☰";
        }),
      );
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          }),
        { threshold: 0.12 },
      );
      document
        .querySelectorAll(".reveal")
        .forEach((el) => observer.observe(el));
      document.getElementById("year").textContent = new Date().getFullYear();
      document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = encodeURIComponent(
          f.get("subject") || "Portfolio enquiry",
        );
        const body = encodeURIComponent(
          `Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`,
        );
        window.location.href = `mailto:sandeepasenavirathna814@gmail.com?subject=${subject}&body=${body}`;
      });
      const glow = document.getElementById("cursorGlow");
      window.addEventListener(
        "pointermove",
        (e) => {
          glow.style.left = e.clientX + "px";
          glow.style.top = e.clientY + "px";
        },
        { passive: true },
      );
