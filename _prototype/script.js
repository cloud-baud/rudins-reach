document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('menu-toggle');
    const closeMenuBtn = document.getElementById('mobile-close-btn');
    const sidebar = document.getElementById('sidebar');

    function toggleSidebar() {
        sidebar.classList.toggle('open');
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleSidebar);
    }

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', closeSidebar);
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 &&
            sidebar.classList.contains('open') &&
            !sidebar.contains(e.target) &&
            e.target !== mobileMenuBtn) {
            closeSidebar();
        }
    });
});
