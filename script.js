// all codes are from tailwind css components, yikes!!!
// mobile menu toggle
    let menuOpen = false;
    function toggleMenu() {
        menuOpen = !menuOpen;
        const menu = document.getElementById('mobileMenu');
        const bar1 = document.getElementById('bar1');
        const bar2 = document.getElementById('bar2');
        const bar3 = document.getElementById('bar3');
        if (menuOpen) {
            menu.classList.remove('hidden');
            menu.classList.add('flex');
            bar1.classList.add('rotate-45', 'translate-y-2');
            bar2.classList.add('opacity-0');
            bar3.classList.add('-rotate-45', '-translate-y-2');
        } else {
            menu.classList.add('hidden');
            menu.classList.remove('flex');
            bar1.classList.remove('rotate-45', 'translate-y-2');
            bar2.classList.remove('opacity-0');
            bar3.classList.remove('-rotate-45', '-translate-y-2');
        }
    }

    // smooth gliding pill & active page highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navPill = document.getElementById('navPill');

    function movePill(targetLink, animate = true) {
        if (!targetLink) {
            // hide pill
            navPill.style.opacity = '0';
            sessionStorage.removeItem('prevPillLeft');
            sessionStorage.removeItem('prevPillWidth');
            return;
        }

        navPill.style.opacity = '1';

        if (!animate) {
            navPill.style.transition = 'none';
        }

        // calculate exact position and width
        const leftPos = targetLink.offsetLeft - 4;
        const widthVal = targetLink.offsetWidth;

        navPill.style.width = `${widthVal}px`;
        navPill.style.transform = `translateX(${leftPos}px)`;

        // store coordinates for smooth glide across page reloads
        sessionStorage.setItem('prevPillLeft', leftPos);
        sessionStorage.setItem('prevPillWidth', widthVal);

        // update desktop link styles
        navLinks.forEach(link => {
            link.classList.remove('font-medium', 'text-zinc-800');
            link.classList.add('text-zinc-500', 'hover:text-zinc-700');
        });
        targetLink.classList.remove('text-zinc-500', 'hover:text-zinc-700');
        targetLink.classList.add('font-medium', 'text-zinc-800');

        if (!animate) {
            navPill.offsetHeight; // trigger browser reflow
            navPill.style.transition = '';
        }
    }

    function syncActivePage() {
        // normalize URL path
        const path = window.location.pathname.split('/').pop().replace('.html', '') || 'index';

        // sync mobile menu active state
        mobileLinks.forEach(link => {
            const linkPage = link.getAttribute('href').split('/').pop().replace('.html', '') || 'index';
            if (linkPage === path) {
                link.classList.remove('text-zinc-500');
                link.classList.add('bg-zinc-50', 'font-medium', 'text-zinc-800');
            }
        });

        // find matching desktop pill link
        for (const link of navLinks) {
            const linkPage = link.getAttribute('href').split('/').pop().replace('.html', '') || 'index';
            if (linkPage === path) {
                return link;
            }
        }
        return null; // Returns null if user is on contact.html
    }

    // run on page load
    window.addEventListener('DOMContentLoaded', () => {
        const activeLink = syncActivePage();
        const prevLeft = sessionStorage.getItem('prevPillLeft');
        const prevWidth = sessionStorage.getItem('prevPillWidth');

        if (activeLink && prevLeft !== null && prevWidth !== null) {
            // place pill at previous page position without animation
            navPill.style.transition = 'none';
            navPill.style.opacity = '1';
            navPill.style.width = `${prevWidth}px`;
            navPill.style.transform = `translateX(${prevLeft}px)`;
            navPill.offsetHeight; // Force reflow
            navPill.style.transition = '';

            // glide to the newly selected page
            requestAnimationFrame(() => movePill(activeLink, true));
        } else {
            movePill(activeLink, false);
        }
    });

    //keep pill aligned when resizing browser window
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-link.font-medium');
        if (activeLink) movePill(activeLink, false);
    });