
import { usersState } from './users-data.js';

// Apply all directory filters together
export function applyDirectoryFilters(renderUsers) {
    usersState.filteredUsers = usersState.usersData.filter(user => {

        // Category filter
        const matchesCategory =
            usersState.activeCategory === 'all' ||
            (usersState.activeCategory === 'pending'
                ? user.verification_status === 'pending'
                : user.category === usersState.activeCategory);

        // Search filter
        const query = usersState.activeSearchTerm.toLowerCase();

        const matchesSearch =
            user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.institution.toLowerCase().includes(query);

        // Verification status filter
        const matchesStatus =
            usersState.activeStatus === 'all' ||
            user.verification_status === usersState.activeStatus;

        // Regional hub filter
        const matchesHub =
            usersState.activeHub === 'all' ||
            user.hub === usersState.activeHub;

        return (
            matchesCategory &&
            matchesSearch &&
            matchesStatus &&
            matchesHub
        );
    });

    // Keep current page within available page range
    const totalPages = Math.ceil(
        usersState.filteredUsers.length / usersState.usersPerPage
    );

    usersState.currentPage = Math.max(
        1,
        Math.min(usersState.currentPage, totalPages || 1)
    );

    renderUsers(usersState.filteredUsers);
}

// Filter users by category
function filterUsersByCategory(category, renderUsers) {
    usersState.activeCategory = category;
    applyDirectoryFilters(renderUsers);
}

// Initialize directory category tabs
export function initializeUserTabs(renderUsers) {
    const tabs = document.querySelectorAll('.directory-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;

            tabs.forEach(item => {
                item.classList.remove(
                    'border-blue-600',
                    'text-blue-700',
                    'font-semibold'
                );

                item.classList.add(
                    'border-transparent',
                    'text-gray-500',
                    'font-medium'
                );
            });

            tab.classList.remove(
                'border-transparent',
                'text-gray-500',
                'font-medium'
            );

            tab.classList.add(
                'border-blue-600',
                'text-blue-700',
                'font-semibold'
            );

            filterUsersByCategory(category, renderUsers);
        });
    });
}

// Search users by name, email or institution
function searchUsers(searchTerm, renderUsers) {
    usersState.activeSearchTerm = searchTerm;
    applyDirectoryFilters(renderUsers);
}

// Initialize user search
export function initializeUserSearch(renderUsers) {
    const searchInput = document.getElementById('user-search');

    if (!searchInput) {
        console.warn('User search input not found.');
        return;
    }

    searchInput.addEventListener('input', () => {
        searchUsers(searchInput.value, renderUsers);
    });
}

// Initialize status filter
export function initializeStatusFilter(renderUsers) {
    const statusFilter = document.getElementById('user-status-filter');

    if (!statusFilter) return;

    statusFilter.addEventListener('change', () => {
        usersState.activeStatus = statusFilter.value;
        applyDirectoryFilters(renderUsers);
    });
}

// Initialize regional hub filter
export function initializeHubFilter(renderUsers) {
    const hubFilter = document.getElementById('user-hub-filter');

    if (!hubFilter) return;

    hubFilter.addEventListener('change', () => {
        usersState.activeHub = hubFilter.value;
        applyDirectoryFilters(renderUsers);
    });
}

// Reset all directory filters
export function resetDirectoryFilters(renderUsers) {
    usersState.activeCategory = 'all';
    usersState.activeSearchTerm = '';
    usersState.activeStatus = 'all';
    usersState.activeHub = 'all';

    document.getElementById('user-search').value = '';
    document.getElementById('user-status-filter').value = 'all';
    document.getElementById('user-hub-filter').value = 'all';

    const tabs = document.querySelectorAll('.directory-tab');

    tabs.forEach(tab => {
        tab.classList.remove(
            'border-blue-600',
            'text-blue-700',
            'font-semibold'
        );

        tab.classList.add(
            'border-transparent',
            'text-gray-500',
            'font-medium'
        );
    });

    applyDirectoryFilters(renderUsers);
}

// Initialize reset button
export function initializeResetFilters(renderUsers) {
    const resetButton = document.getElementById('reset-user-filters');

    if (!resetButton) return;

    resetButton.addEventListener('click', () => {
        resetDirectoryFilters(renderUsers);
    });
}
