// =====================================
// GHR EXPERT - JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // LOADING SCREEN
    const loader = document.getElementById("loader");

    window.addEventListener("load", function () {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 500);
    });


    // THEME TOGGLE
    const themeToggle = document.getElementById("theme-toggle");

    // Ambil tema yang pernah dipilih pengguna
    const savedTheme = localStorage.getItem("ghr-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    // Tukar tulisan pada butang tema
    function updateThemeButton() {

        if (document.body.classList.contains("light-theme")) {
            themeToggle.textContent = "🌙 Tema Hitam";
        } else {
            themeToggle.textContent = "☀ Tema Putih";
        }

    }

    if (themeToggle) {

        updateThemeButton();

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-theme");

            if (document.body.classList.contains("light-theme")) {
                localStorage.setItem("ghr-theme", "light");
            } else {
                localStorage.setItem("ghr-theme", "dark");
            }

            updateThemeButton();

        });

    }


    // SCROLL PROGRESS
    const progress = document.createElement("div");
    progress.id = "scroll-progress";
    document.body.appendChild(progress);


    // BACK TO TOP
    const topButton = document.getElementById("back-to-top");

    function updateScroll() {

        const scrollTop = window.scrollY;

        const pageHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage = pageHeight > 0
            ? (scrollTop / pageHeight) * 100
            : 0;

        progress.style.width = percentage + "%";

        if (scrollTop > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    }

    window.addEventListener("scroll", updateScroll);
    updateScroll();


    // BACK TO TOP CLICK
    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // CUSTOM CURSOR
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        let mouseX = 0;
        let mouseY = 0;

        let outlineX = 0;
        let outlineY = 0;

        document.addEventListener("mousemove", function (event) {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top = mouseY + "px";

        });

        function animateCursor() {

            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            cursorOutline.style.left = outlineX + "px";
            cursorOutline.style.top = outlineY + "px";

            requestAnimationFrame(animateCursor);

        }

        animateCursor();


        // CURSOR HOVER
        const clickable = document.querySelectorAll(
            "a, button, .card"
        );

        clickable.forEach(function (element) {

            element.addEventListener("mouseenter", function () {
                cursorOutline.classList.add("hover");
            });

            element.addEventListener("mouseleave", function () {
                cursorOutline.classList.remove("hover");
            });

        });

    } else {

        cursorDot.style.display = "none";
        cursorOutline.style.display = "none";

    }


    // REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".section, .card, .about-visual, .about-text, .why-item"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    // ACTIVE NAVIGATION
    const navLinks = document.querySelectorAll(".nav-links a");

    const sections = document.querySelectorAll(
        "#utama, #tentang, #perkhidmatan, #kelebihan, #faq, #hubungi"
    );

    function updateNavigation() {

        let currentSection = "utama";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 160;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateNavigation);
    updateNavigation();


    // 3D CARD HOVER
    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 18;
            const rotateY = (x - centerX) / 18;

            card.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });

        card.addEventListener("mouseleave", function () {

            card.style.transform =
                "perspective(800px) rotateX(0) rotateY(0)";

        });

    });


    // HERO SPOTLIGHT
    const hero = document.querySelector(".hero");

    if (hero) {

        hero.addEventListener("mousemove", function (event) {

            const rect = hero.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            hero.style.setProperty("--mouse-x", x + "px");
            hero.style.setProperty("--mouse-y", y + "px");

        });

    }


    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("open");

            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("open");

                otherItem.querySelector(".faq-answer").style.maxHeight = null;

            });

            if (!isOpen) {

                item.classList.add("open");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });


    // SMOOTH NAVIGATION
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }

        });

    });


    console.log("GHR EXPERT Website Ready!");

});