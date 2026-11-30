import { usersState } from './users/users-data.js';

import {
    renderPagination,
    initializePagination
} from './users/users-pagination.js';

import {
    applyDirectoryFilters,
    initializeUserTabs,
    initializeUserSearch,
    initializeStatusFilter,
    initializeHubFilter,
    initializeResetFilters
} from './users/users-directory.js';

import {
    initializeUserSelection,
    updateUserSelectionUI
} from './users/users-selection.js';

import {
    initializeUserProfile,
} from './users/users-profile.js';

import {
    initializeAddUser
} from './users/users-management.js';

import {
    initializeUserDeletion
} from './users/users-deletion.js';

import {
    exportSelectedUsersToCSV,
    initializeUserExport
} from './users/users-export.js';

import {
    initializeVerificationManagement,
    initializeAccountManagement,
    getBulkUserActions
} from './users/users-actions.js';

// Render users in the directory table
function renderUsers(users) {
    const tableBody = document.getElementById('users-table-body');

    if (!tableBody) {
        console.warn('Users table body not found.');
        return;
    }

    // Calculate records for the current page.
    const startIndex = (usersState.currentPage - 1) * usersState.usersPerPage;
    const endIndex = startIndex + usersState.usersPerPage;

    const paginatedUsers = users.slice(startIndex, endIndex);

    // Update pagination information and controls.
    renderPagination(users.length);

    if (paginatedUsers.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-10 text-center text-gray-500">
                    No users found matching your criteria.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = paginatedUsers.map(user => `
        <tr class="hover:bg-gray-50 transition">
            <td class="px-5 py-4">
                <input
                    type="checkbox"
                    class="user-selection-checkbox w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    data-select-user-id="${user.id}"
                    ${usersState.selectedUserIds.has(String(user.id)) ? 'checked' : ''}
                    aria-label="Select ${user.name}"
                >
            </td>
            <td class="px-6 py-4">
                <div class="font-medium text-gray-900">${user.name}</div>
                <div class="text-xs text-gray-500">${user.email}</div>
            </td>

            <td class="px-6 py-4 text-sm text-gray-600 capitalize">
                ${user.category.replace('-', ' ')}
            </td>

            <td class="px-6 py-4 text-sm text-gray-600 capitalize">
                ${user.hub.replace('-', ' ')}
            </td>

            <td class="px-6 py-4 text-sm text-gray-600">
                ${user.joined}
            </td>

            <!-- Account Status -->
            <td class="px-5 py-4">
                <span class="inline-flex rounded-full px-3 py-1 text-xs font-medium ${getAccountStatusClass(user.account_status)}">
                    ${formatUserStatus(user.account_status)}
                </span>
            </td>

            <!-- Verification Status -->
            <td class="px-5 py-4">
                <span class="inline-flex rounded-full px-3 py-1 text-xs font-medium ${getVerificationStatusClass(user.verification_status)}">
                    ${formatUserStatus(user.verification_status)}
                </span>
            </td>

            <!-- Actions -->
            <td class="px-6 py-4 text-right">
                <button
                    type="button"
                    class="text-gray-500 hover:text-blue-700"
                    title="View user"
                    data-user-id="${user.id}"
                >
                    <i data-lucide="eye" class="w-4 h-4"></i>
                </button>

                <button
                    type="button"
                    class="text-gray-500 hover:text-red-600 transition"
                    title="Delete user"
                    data-delete-user-id="${user.id}"
                >
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            </td>
        </tr>
    `).join('');

    lucide.createIcons();
    updateUserSelectionUI();
}

// Format account and verification statuses for display
function formatUserStatus(status) {
    const labels = {
        pending_activation: 'Pending Activation',
        active: 'Active',
        suspended: 'Suspended',
        deactivated: 'Deactivated',
        verified: 'Verified',
        pending: 'Pending',
        rejected: 'Rejected'
    };

    return labels[status] || status;
}

function getAccountStatusClass(status) {
    const classes = {
        active: 'bg-green-100 text-green-700',
        pending_activation: 'bg-yellow-100 text-yellow-700',
        suspended: 'bg-red-100 text-red-700',
        deactivated: 'bg-gray-100 text-gray-700'
    };

    return classes[status] || 'bg-gray-100 text-gray-700';
}

function getVerificationStatusClass(status) {
    const classes = {
        verified: 'bg-green-100 text-green-700',
        pending: 'bg-yellow-100 text-yellow-700',
        rejected: 'bg-red-100 text-red-700'
    };

    return classes[status] || 'bg-gray-100 text-gray-700';
}

// Initialize all Users page functionality
function initializeUsersPage() {
    applyDirectoryFilters(renderUsers);
    initializeUserTabs(renderUsers);
    initializeUserSearch(renderUsers);
    initializeStatusFilter(renderUsers);
    initializeHubFilter(renderUsers);
    initializeResetFilters(renderUsers);
    initializePagination(renderUsers);
    initializeUserSelection(renderUsers, {
        ...getBulkUserActions(renderUsers),
        exportSelectedUsersToCSV
    });
    initializeUserExport();
    initializeUserProfile();
    initializeAccountManagement(renderUsers);
    initializeVerificationManagement(renderUsers);
    initializeUserDeletion(renderUsers);
    initializeAddUser(renderUsers);
}

// Expose the initialization function to navigation.js
window.initializeUsersPage = initializeUsersPage;

