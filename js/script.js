document.getElementById("year").textContent = new Date().getFullYear();

        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.isIntersecting) e.target.classList.add("in");
            }
        }, { threshold: 0.12 });

        document.querySelectorAll(".reveal").forEach(el => io.observe(el));

        const drawer = document.getElementById("drawer");
        const openMenu = document.getElementById("openMenu");
        const closeMenu = document.getElementById("closeMenu");
        const overlay = document.getElementById("overlay");

        function openDrawer() {
            drawer.classList.add("open");
            drawer.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
        function closeDrawer() {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        openMenu?.addEventListener("click", openDrawer);
        closeMenu?.addEventListener("click", closeDrawer);
        overlay?.addEventListener("click", closeDrawer);

        document.querySelectorAll(".drawer-link").forEach(a => {
            a.addEventListener("click", closeDrawer);
        });

        const themeToggle = document.getElementById("themeToggle");
        const root = document.documentElement;

        function setToggleIcon() {
            themeToggle.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
        }

        function setTheme(theme) {
            root.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            setToggleIcon();
        }

        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        else setToggleIcon();

        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            setTheme(next);
        });

        

            const industryToggle = document.getElementById("industryToggle");
            const industryCollapse = document.getElementById("industryCollapse");

            industryToggle?.addEventListener("click", () => {
                const isOpen = industryToggle.getAttribute("aria-expanded") === "true";
                industryToggle.setAttribute("aria-expanded", String(!isOpen));
                if (industryCollapse) industryCollapse.hidden = isOpen;
            });

            document.querySelectorAll("#industryCollapse .drawer-link").forEach(a => {
                a.addEventListener("click", closeDrawer);
            });
    

        document.getElementById("year").textContent = new Date().getFullYear();

        const drawer = document.getElementById("drawer");
        const openMenu = document.getElementById("openMenu");
        const closeMenu = document.getElementById("closeMenu");
        const overlay = document.getElementById("overlay");

        function openDrawer() {
            drawer.classList.add("open");
            drawer.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
        function closeDrawerFn() {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        openMenu?.addEventListener("click", openDrawer);
        closeMenu?.addEventListener("click", closeDrawerFn);
        overlay?.addEventListener("click", closeDrawerFn);

        const themeToggle = document.getElementById("themeToggle");
        const root = document.documentElement;

        function setToggleIcon() {
            themeToggle.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
        }
        function setTheme(theme) {
            root.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            setToggleIcon();
        }

        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        else setToggleIcon();

        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            setTheme(next);
        });
    

       
        document.getElementById("year").textContent = new Date().getFullYear();

 
        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.isIntersecting) e.target.classList.add("in");
            }
        }, { threshold: 0.12 });

        document.querySelectorAll(".reveal").forEach(el => io.observe(el));

 
        const drawer = document.getElementById("drawer");
        const openMenu = document.getElementById("openMenu");
        const closeMenu = document.getElementById("closeMenu");
        const overlay = document.getElementById("overlay");

        function openDrawer() {
            drawer.classList.add("open");
            drawer.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
        function closeDrawer() {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        openMenu?.addEventListener("click", openDrawer);
        closeMenu?.addEventListener("click", closeDrawer);
        overlay?.addEventListener("click", closeDrawer);

        document.querySelectorAll(".drawer-link").forEach(a => {
            a.addEventListener("click", closeDrawer);
        });

    
        const themeToggle = document.getElementById("themeToggle");
        const root = document.documentElement;

        function setToggleIcon() {
            themeToggle.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
        }

        function setTheme(theme) {
            root.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            setToggleIcon();
        }

        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        else setToggleIcon();

        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            setTheme(next);
        });

 

            (function () {
                const cards = Array.from(document.querySelectorAll(".job-card"));

                function closeAll(exceptCard) {
                    cards.forEach(card => {
                        if (exceptCard && card === exceptCard) return;
                        card.classList.remove("open");
                        const head = card.querySelector(".job-head");
                        const panel = card.querySelector(".job-details");
                        if (head) head.setAttribute("aria-expanded", "false");
                        if (panel) panel.hidden = true;
                    });
                }

                function toggleCard(card) {
                    const head = card.querySelector(".job-head");
                    const panel = card.querySelector(".job-details");
                    if (!head || !panel) return;

                    const isOpen = card.classList.contains("open");

                     
                    closeAll(card);

                    if (isOpen) {
                        card.classList.remove("open");
                        head.setAttribute("aria-expanded", "false");
                        panel.hidden = true;
                        return;
                    }

                    card.classList.add("open");
                    head.setAttribute("aria-expanded", "true");
                    panel.hidden = false;

                   
                    const y = card.getBoundingClientRect().top + window.scrollY - 90;
                    if (window.innerWidth <= 980) {
                        window.scrollTo({ top: y, behavior: "smooth" });
                    }
                }

                cards.forEach(card => {
                    const head = card.querySelector(".job-head");
                    const btn = card.querySelector(".btn-desc");

                    
                    head?.addEventListener("click", (e) => {
                 
                        if (e.target && e.target.closest(".btn-desc")) return;
                        toggleCard(card);
                    });

                   
                    btn?.addEventListener("click", (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleCard(card);
                    });

            
                    head?.addEventListener("keydown", (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleCard(card);
                        }
                        if (e.key === "Escape") {
                            e.preventDefault();
                            closeAll();
                        }
                    });
                });
 
                document.addEventListener("click", (e) => {
                    const openCard = document.querySelector(".job-card.open");
                    if (!openCard) return;
                    if (!e.target.closest(".job-card")) closeAll();
                });
            })();

    

        document.getElementById("year").textContent = new Date().getFullYear();

        const drawer = document.getElementById("drawer");
        const openMenu = document.getElementById("openMenu");
        const closeMenu = document.getElementById("closeMenu");
        const overlay = document.getElementById("overlay");

        function openDrawer() {
            drawer.classList.add("open");
            drawer.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
        function closeDrawerFn() {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        openMenu?.addEventListener("click", openDrawer);
        closeMenu?.addEventListener("click", closeDrawerFn);
        overlay?.addEventListener("click", closeDrawerFn);

        const themeToggle = document.getElementById("themeToggle");
        const root = document.documentElement;

        function setToggleIcon() {
            themeToggle.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
        }
        function setTheme(theme) {
            root.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            setToggleIcon();
        }

        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        else setToggleIcon();

        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            setTheme(next);
        });
    

        document.getElementById("year").textContent = new Date().getFullYear();

        const drawer = document.getElementById("drawer");
        const openMenu = document.getElementById("openMenu");
        const closeMenu = document.getElementById("closeMenu");
        const overlay = document.getElementById("overlay");

        function openDrawer() {
            drawer.classList.add("open");
            drawer.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
        function closeDrawerFn() {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        openMenu?.addEventListener("click", openDrawer);
        closeMenu?.addEventListener("click", closeDrawerFn);
        overlay?.addEventListener("click", closeDrawerFn);

        const themeToggle = document.getElementById("themeToggle");
        const root = document.documentElement;

        function setToggleIcon() {
            themeToggle.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
        }
        function setTheme(theme) {
            root.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            setToggleIcon();
        }

        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        else setToggleIcon();

        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            setTheme(next);
        });

        const form = document.getElementById("contactForm");
        const status = document.getElementById("formStatus");

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            status.textContent = "Message ready to send. Connect this form to your backend or email service to deliver submissions.";
            form.reset();
        });
    

        document.getElementById("year").textContent = new Date().getFullYear();

        const drawer = document.getElementById("drawer");
        const openMenu = document.getElementById("openMenu");
        const closeMenu = document.getElementById("closeMenu");
        const overlay = document.getElementById("overlay");

        function openDrawer() {
            drawer.classList.add("open");
            drawer.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
        function closeDrawerFn() {
            drawer.classList.remove("open");
            drawer.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        openMenu?.addEventListener("click", openDrawer);
        closeMenu?.addEventListener("click", closeDrawerFn);
        overlay?.addEventListener("click", closeDrawerFn);

        const themeToggle = document.getElementById("themeToggle");
        const root = document.documentElement;

        function setToggleIcon() {
            themeToggle.textContent = root.dataset.theme === "dark" ? "☾" : "☀";
        }
        function setTheme(theme) {
            root.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            setToggleIcon();
        }

        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        else setToggleIcon();

        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            setTheme(next);
        });
