// Menu toggles
document.querySelectorAll('.nav-item.has-submenu').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const menuId = item.dataset.menu;
        const submenu = document.getElementById(`submenu-${menuId}`);
        
        // Hide other submenus
        document.querySelectorAll('.submenu').forEach(m => m.classList.remove('active'));
        
        // Show clicked submenu
        if (submenu) {
            submenu.classList.add('active');
            submenu.style.display = 'grid';
        }
    });
});

// Rollup section toggles
document.querySelectorAll('.rollup-header').forEach(header => {
    header.addEventListener('click', () => {
        const toggleId = header.dataset.toggle;
        const content = document.getElementById(toggleId);
        
        if (content) {
            const isHidden = content.style.display === 'none';
            content.style.display = isHidden ? 'block' : 'none';
        }
    });
});

// User menu toggle
const userMenuTrigger = document.getElementById('user-menu-trigger');
const userMenu = document.getElementById('user-menu');

if (userMenuTrigger && userMenu) {
    userMenuTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        userMenu.style.display = userMenu.style.display === 'none' ? 'block' : 'none';
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!userMenuTrigger.contains(e.target) && !userMenu.contains(e.target)) {
            userMenu.style.display = 'none';
        }
    });
}

console.log('Dashboard loaded!');