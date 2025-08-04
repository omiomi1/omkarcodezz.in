document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const hamburgerBtn = document.getElementById('hamburger-menu');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburgerBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    });

    closeMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = ''; // Restore scrolling
    });

    // Close mobile menu when a link is clicked
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        });
    });

    // Desktop Search Modal Toggle
    const searchBtnDesktop = document.getElementById('search-btn-desktop');
    const searchModalDesktop = document.getElementById('search-modal-desktop');

    searchBtnDesktop.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevent click from bubbling up and closing immediately
        searchModalDesktop.classList.toggle('hidden');
    });

    // Close desktop search modal if clicked outside
    document.addEventListener('click', (event) => {
        if (!searchModalDesktop.contains(event.target) && !searchBtnDesktop.contains(event.target)) {
            searchModalDesktop.classList.add('hidden');
        }
    });

    // Mobile Search Modal Toggle
    const searchBtnMobile = document.getElementById('search-btn-mobile');
    const closeSearchMobileBtn = document.getElementById('close-search-mobile');
    const searchModalMobile = document.getElementById('search-modal-mobile');

    searchBtnMobile.addEventListener('click', () => {
        searchModalMobile.classList.remove('translate-y-full');
        searchModalMobile.classList.add('translate-y-0');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    closeSearchMobileBtn.addEventListener('click', () => {
        searchModalMobile.classList.remove('translate-y-0');
        searchModalMobile.classList.add('translate-y-full');
        document.body.style.overflow = ''; // Restore scrolling
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Optional: Add intersection observer for reveal animations on scroll
    const animateElements = document.querySelectorAll('.animate-fade-in-up');
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of element visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        observer.observe(el);
    });

});