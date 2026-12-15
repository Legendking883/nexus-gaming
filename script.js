
/* =================================
   NEXUS GAMING - MAIN JAVASCRIPT
   LEGENDKING883
================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. ACTIVE NAVIGATION LINK
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage && linkPage.split("#")[0] === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // 2. UPDATE FOOTER YEAR
    document.querySelectorAll(".current-year, #year").forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // 3. NOTIFICATION SYSTEM
    window.nexusNotify = function (message) {
        let notification = document.getElementById("nexus-notification");

        if (!notification) {
            notification = document.createElement("div");
            notification.id = "nexus-notification";

            notification.style.cssText = `
                position: fixed;
                bottom: 25px;
                right: 25px;
                background: #8c35ff;
                color: white;
                padding: 15px 22px;
                border-radius: 10px;
                box-shadow: 0 0 20px #8c35ff;
                z-index: 9999;
                font-family: Arial, sans-serif;
                max-width: 85%;
                opacity: 0;
                transition: opacity 0.3s;
            `;

            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.style.opacity = "1";

        clearTimeout(window.nexusNotificationTimer);

        window.nexusNotificationTimer = setTimeout(function () {
            notification.style.opacity = "0";
        }, 3000);
    };

    // 4. SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(
        ".game, .library-game, .community-card, .admin-card"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("nexus-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            element.classList.add("nexus-reveal");
            observer.observe(element);
        });
    }

    // 5. GAME CARD INTERACTIONS
    document.querySelectorAll(".game[data-message]").forEach(function (game) {
        game.addEventListener("click", function () {
            window.nexusNotify(game.dataset.message);
        });
    });

    // 6. SMOOTH INTERNAL LINKS
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    console.log("NEXUS GAMING website loaded successfully!");
});
