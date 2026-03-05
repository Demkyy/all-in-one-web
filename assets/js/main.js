(function () {
    const mainNav = document.getElementById("mainNav");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelectorAll(".main-nav a");
    const revealItems = document.querySelectorAll(".reveal");
    const filterChips = document.querySelectorAll(".filter-chip");
    const serviceCards = document.querySelectorAll(".service-card");
    const counters = document.querySelectorAll("[data-counter]");
    const year = document.getElementById("year");
    const progressBar = document.getElementById("progressBar");
    const toTop = document.getElementById("toTop");

    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (mainNav && menuToggle) {
                mainNav.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    });

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });

    filterChips.forEach(function (chip) {
        chip.addEventListener("click", function () {
            filterChips.forEach(function (item) {
                item.classList.remove("is-active");
            });
            chip.classList.add("is-active");

            const activeFilter = chip.dataset.filter || "all";
            serviceCards.forEach(function (card) {
                const tags = card.dataset.tags || "";
                const visible = activeFilter === "all" || tags.includes(activeFilter);
                card.classList.toggle("is-hidden", !visible);
            });
        });
    });

    const counterObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                const element = entry.target;
                const target = Number(element.getAttribute("data-counter")) || 0;
                const start = performance.now();
                const duration = 850;

                const animate = function (now) {
                    const progress = Math.min((now - start) / duration, 1);
                    element.textContent = String(Math.floor(target * progress));
                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        element.textContent = String(target);
                    }
                };

                requestAnimationFrame(animate);
                observer.unobserve(element);
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });

    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                const activeHref = "#" + entry.target.id;
                navLinks.forEach(function (link) {
                    link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
                });
            });
        },
        { threshold: 0.55 }
    );

    sections.forEach(function (section) {
        navObserver.observe(section);
    });

    const onScroll = function () {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = progress + "%";
        }

        if (toTop) {
            toTop.classList.toggle("is-visible", scrollTop > 420);
        }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTop) {
        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
})();
