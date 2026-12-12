// universal navbar!! :)
document.addEventListener("DOMContentLoaded", () => {
    const navHTML = `
    <nav class="bg-white px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative">
        <a href="index.html" class="text-xl font-bold tracking-tight text-zinc-900">
            GAUPALAWES
        </a>

        <div id="navContainer" class="relative hidden md:flex items-center bg-zinc-50 border border-zinc-200 rounded-full p-1 gap-2">
            <span id="navPill" class="absolute top-1 bottom-1 left-1 bg-white border border-zinc-200 rounded-full shadow-2xs transition-all duration-300 ease-out pointer-events-none"></span>

            <a href="index.html" class="nav-link relative z-10 px-4 py-1.5 rounded-full text-sm transition-colors duration-200 text-zinc-500 hover:text-zinc-700">Home</a>
            <a href="projects.html" class="nav-link relative z-10 px-4 py-1.5 rounded-full text-sm transition-colors duration-200 text-zinc-500 hover:text-zinc-700">Projects</a>
            <a href="skills.html" class="nav-link relative z-10 px-4 py-1.5 rounded-full text-sm transition-colors duration-200 text-zinc-500 hover:text-zinc-700">Skills</a>
            <a href="about.html" class="nav-link relative z-10 px-4 py-1.5 rounded-full text-sm transition-colors duration-200 text-zinc-500 hover:text-zinc-700">About</a>
        </div>

        <a href="contact.html" class="hidden md:flex items-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 hover:text-zinc-200 text-sm font-medium pl-5 pr-2 py-2 rounded-full cursor-pointer border-0">
            Contact
            <span class="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
        </a>

        <button id="hamburger" onclick="toggleMenu()" class="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
            <span id="bar1" class="block w-6 h-0.5 bg-zinc-800 transition-transform"></span>
            <span id="bar2" class="block w-6 h-0.5 bg-zinc-800 transition-opacity"></span>
            <span id="bar3" class="block w-6 h-0.5 bg-zinc-800 transition-transform"></span>
        </button>

        <div id="mobileMenu" class="hidden absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex-col p-5 gap-1 md:hidden z-50">
            <a href="index.html" class="mobile-link block px-4 py-2.5 rounded-lg text-sm text-zinc-500 hover:bg-zinc-50">Home</a>
            <a href="projects.html" class="mobile-link block px-4 py-2.5 rounded-lg text-sm text-zinc-500 hover:bg-zinc-50">Projects</a>
            <a href="skills.html" class="mobile-link block px-4 py-2.5 rounded-lg text-sm text-zinc-500 hover:bg-zinc-50">Skills</a>
            <a href="about.html" class="mobile-link block px-4 py-2.5 rounded-lg text-sm text-zinc-500 hover:bg-zinc-50">About</a>
            <a href="contact.html" class="flex items-center justify-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer border-0 mt-3 w-fit">
                Contact
                <span class="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
            </a>
        </div>
    </nav>`;

    const mount = document.getElementById("navbar-slot");
    if (!mount) return;
    mount.insertAdjacentHTML("beforebegin", navHTML);
    mount.remove();

    initNavbar();
});

function initNavbar() {
    let menuOpen = false;
    window.toggleMenu = function () {
        menuOpen = !menuOpen;
        const menu = document.getElementById("mobileMenu");
        const bar1 = document.getElementById("bar1");
        const bar2 = document.getElementById("bar2");
        const bar3 = document.getElementById("bar3");
        if (menuOpen) {
            menu.classList.remove("hidden");
            menu.classList.add("flex");
            bar1.classList.add("rotate-45", "translate-y-2");
            bar2.classList.add("opacity-0");
            bar3.classList.add("-rotate-45", "-translate-y-2");
        } else {
            menu.classList.add("hidden");
            menu.classList.remove("flex");
            bar1.classList.remove("rotate-45", "translate-y-2");
            bar2.classList.remove("opacity-0");
            bar3.classList.remove("-rotate-45", "-translate-y-2");
        }
    };

    const navLinks = document.querySelectorAll(".nav-link");
    const mobileLinks = document.querySelectorAll(".mobile-link");
    const navPill = document.getElementById("navPill");

    function movePill(targetLink, animate = true) {
        if (!targetLink) {
            navPill.style.opacity = "0";
            sessionStorage.removeItem("prevPillLeft");
            sessionStorage.removeItem("prevPillWidth");
            return;
        }

        navPill.style.opacity = "1";
        if (!animate) navPill.style.transition = "none";

        const leftPos = targetLink.offsetLeft - 4;
        const widthVal = targetLink.offsetWidth;

        navPill.style.width = `${widthVal}px`;
        navPill.style.transform = `translateX(${leftPos}px)`;

        sessionStorage.setItem("prevPillLeft", leftPos);
        sessionStorage.setItem("prevPillWidth", widthVal);

        navLinks.forEach((link) => {
            link.classList.remove("font-medium", "text-zinc-800");
            link.classList.add("text-zinc-500", "hover:text-zinc-700");
        });
        targetLink.classList.remove("text-zinc-500", "hover:text-zinc-700");
        targetLink.classList.add("font-medium", "text-zinc-800");

        if (!animate) {
            navPill.offsetHeight;
            navPill.style.transition = "";
        }
    }

    function syncActivePage() {
        const path = window.location.pathname.split("/").pop().replace(".html", "") || "index";

        mobileLinks.forEach((link) => {
            const linkPage = link.getAttribute("href").split("/").pop().replace(".html", "") || "index";
            if (linkPage === path) {
                link.classList.remove("text-zinc-500");
                link.classList.add("bg-zinc-50", "font-medium", "text-zinc-800");
            }
        });

        for (const link of navLinks) {
            const linkPage = link.getAttribute("href").split("/").pop().replace(".html", "") || "index";
            if (linkPage === path) return link;
        }
        return null;
    }

    const activeLink = syncActivePage();
    const prevLeft = sessionStorage.getItem("prevPillLeft");
    const prevWidth = sessionStorage.getItem("prevPillWidth");

    if (activeLink && prevLeft !== null && prevWidth !== null) {
        navPill.style.transition = "none";
        navPill.style.opacity = "1";
        navPill.style.width = `${prevWidth}px`;
        navPill.style.transform = `translateX(${prevLeft}px)`;
        navPill.offsetHeight;
        navPill.style.transition = "";
        requestAnimationFrame(() => movePill(activeLink, true));
    } else {
        movePill(activeLink, false);
    }

    window.addEventListener("resize", () => {
        const currentActive = document.querySelector(".nav-link.font-medium");
        if (currentActive) movePill(currentActive, false);
    });
}