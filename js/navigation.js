// Available dashboard pages
const pages = {
    overview: './Components/Pages/Overview.html',
    users: './Components/Pages/Users.html',
    events: './Components/Pages/Events.html',
    booths: './Components/Pages/Booths.html'
};


// Load a selected dashboard page
async function loadPage(pageName) {

    // Check whether the requested page exists
    if (!pages[pageName]) {
        console.warn(`Page "${pageName}" does not exist.`);
        pageName = 'overview';
    }

    //update sidebar active state
    updateActiveNavigation(pageName);

    // Load the selected page
    await loadComponent(
        'page-container',
        pages[pageName]
    );

    // Load components belonging to the Overview page
    if (pageName === 'overview') {

        await Promise.all([

            loadComponent(
                'broadcast-container',
                './Components/BroadcastBanner.html'
            ),

            loadComponent(
                'dashboard-header-container',
                './Components/DashboardHeader.html'
            ),

            loadComponent(
                'stats-cards-container',
                './Components/StatsCards.html'
            ),

            loadComponent(
                'analytics-container',
                './Components/Analytics.html'
            ),

            loadComponent(
                'promotional-sections-container',
                './Components/PromotionalSections.html'
            ),

            loadComponent(
                'approvals-container',
                './Components/Approvals.html'
            ),
        ]);
    }
    // Load components belonging to the Users page
        if (pageName === 'users') {
        await Promise.all([
            loadComponent('users-header-container', './Components/Users/UsersHeader.html'),
            loadComponent('users-stats-container', './Components/Users/UsersStats.html'),
            loadComponent('users-directory-container', './Components/Users/UsersDirectory.html'),
            loadComponent('user-profile-modal-container', './Components/Users/UserProfileModal.html'),
            loadComponent('delete-user-modal-container', './Components/Users/DeleteUserModal.html'),
            loadComponent('add-user-modal-container', './Components/Users/AddUserModal.html')
        ]);

        window.initializeUsersPage();
    }

    // Load components belonging to the Events page
    if (pageName === 'events') {
        await Promise.all([
            loadComponent('events-header-container', './Components/Events/EventsHeader.html'),
            loadComponent('events-stats-container', './Components/Events/EventsStats.html'),
            loadComponent('events-directory-container', './Components/Events/EventsDirectory.html'),
            loadComponent('event-details-modal-container', './Components/Events/EventDetailsModal.html'),
            loadComponent('add-event-modal-container', './Components/Events/AddEventModal.html'),
            loadComponent('delete-event-modal-container', './Components/Events/DeleteEventModal.html')
        ]);

        window.initializeEventsPage();
    }

    // Load components belonging to the Booths page
    if (pageName === 'booths') {
        await Promise.all([
            loadComponent('booths-header-container', './Components/Booths/BoothsHeader.html'),
            loadComponent('booths-stats-container', './Components/Booths/BoothsStats.html'),
            loadComponent('booths-directory-container', './Components/Booths/BoothsDirectory.html'),
            loadComponent('booth-details-modal-container', './Components/Booths/BoothDetailsModal.html'),
            loadComponent('add-booth-modal-container', './Components/Booths/AddBoothModal.html'),
            loadComponent('delete-booth-modal-container', './Components/Booths/DeleteBoothModal.html')
        ]);

        window.initializeBoothsPage();
    }

    // Initialize Lucide icons after components are loaded
    lucide.createIcons();

    // Initialize page-specific functionality
    if (pageName === 'overview') {
        initializeRegistrationChart();
    }
}

// Update the active sidebar navigation link
function updateActiveNavigation(pageName) {
    const navigationLinks = document.querySelectorAll(
        '#admin-sidebar nav a[href^="#"]'
    );

    navigationLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${pageName}`;

        link.classList.toggle('bg-blue-700', isActive);
        link.classList.toggle('text-white', isActive);
        link.classList.toggle('font-medium', isActive);

        link.classList.toggle('text-gray-800', !isActive);
        link.classList.toggle('hover:bg-gray-100', !isActive);
    });
}

// Handle navigation when the URL hash changes
function handleRouteChange() {

    const pageName = window.location.hash.substring(1) || 'overview';

    loadPage(pageName);
}


// Initialize dashboard navigation
async function initializeNavigation() {

    // Listen for changes to the URL hash
    window.addEventListener('hashchange', handleRouteChange);

    // Load the initial page
    const initialPage = window.location.hash.substring(1) || 'overview';

    await loadPage(initialPage);

    // Set the default route if no hash exists
    if (!window.location.hash) {
        history.replaceState(null, '', '#overview');
    }
}