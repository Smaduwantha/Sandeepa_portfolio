const observer = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.1 },
      );
      document.querySelectorAll(".reveal").forEach((x) => observer.observe(x));
      document.getElementById("year").textContent = new Date().getFullYear();
      document.querySelectorAll(".filter").forEach((b) =>
        b.addEventListener("click", () => {
          document
            .querySelectorAll(".filter")
            .forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          document
            .querySelectorAll(".card")
            .forEach(
              (c) =>
                (c.style.display =
                  b.dataset.filter === "all" ||
                  c.dataset.category === b.dataset.filter
                    ? ""
                    : "none"),
            );
        }),
      );
      const projects = {
        fashion: {
          title: "Simple Fashion – Online Store",
          text: "A fashion storefront with Home, Shop, Blog, About and Contact navigation, featured products, new arrivals, promotional sections and store information. The public repository contains multiple HTML pages, a stylesheet and a JavaScript file. Technologies: HTML, CSS and JavaScript.",
          url: "https://smaduwantha.github.io/Simple_Fashion/",
        },
        slider: {
          title: "Creative Animal Slider Page",
          text: "An image-focused slider page with large visual panels, animal-themed headings, descriptive copy and See More / Subscribe actions. The public repository contains an HTML page, CSS stylesheet and JavaScript file. Technologies: HTML, CSS and JavaScript.",
          url: "https://smaduwantha.github.io/Simple_web_page/",
        },
      };
      const modal = document.getElementById("modal");
      document.querySelectorAll(".details").forEach((b) =>
        b.addEventListener("click", () => {
          let p = projects[b.dataset.project];
          document.getElementById("modalTitle").textContent = p.title;
          document.getElementById("modalText").textContent = p.text;
          document.getElementById("modalLink").href = p.url;
          modal.classList.add("open");
        }),
      );
      function closeModal() {
        modal.classList.remove("open");
      }
      document.getElementById("close").addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
