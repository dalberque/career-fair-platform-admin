
async function loadComponent(elementId, filePath) {
    const container = document.getElementById(elementId);

    if (!container) {
        throw new Error(`Container #${elementId} not found`);
    }

    try {
        const response = await fetch(filePath, {
            cache: 'no-store'
        });

        if (!response.ok) {
            throw new Error(`Unable to load ${filePath}`);
        }

        container.innerHTML = await response.text();

    } catch (error) {
        console.error(error);

        container.innerHTML = `
            <p class="p-4 text-sm text-red-600">
                Component could not be loaded.
            </p>
        `;
    }
}

// Make component loader accessible to traditional scripts
window.loadComponent = loadComponent;

async function initializeDashboard() {

    // Load shared dashboard components
    await Promise.all([

        loadComponent(
            'sidebar-container',
            './Components/SideBar.html'
        ),

        loadComponent(
            'topnav-container',
            './Components/TopNav.html'
        )

    ]);

    // Initialize Lucide icons
    lucide.createIcons();

    // Initialize dashboard navigation
    await initializeNavigation();
}



// Initialize dashboard
initializeDashboard();