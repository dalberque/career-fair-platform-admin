import { usersState } from './users-data.js';


// Format account and verification statuses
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


// Escape CSV values and protect against spreadsheet formula injection
function escapeCSV(value) {
    let text = String(value ?? '');

    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
}


// Generate and download CSV file
function downloadCSV(headers, rows, filename) {
    const csvContent = [
        headers.map(escapeCSV).join(','),
        ...rows.map(row => row.map(escapeCSV).join(','))
    ].join('\r\n');

    const blob = new Blob(
        ['\uFEFF' + csvContent],
        { type: 'text/csv;charset=utf-8;' }
    );

    const downloadUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');

    downloadLink.href = downloadUrl;
    downloadLink.download = filename;

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    URL.revokeObjectURL(downloadUrl);
}


// Shared CSV headers
const exportHeaders = [
    'User ID',
    'Full Name',
    'Email Address',
    'Institution / Company',
    'Category',
    'Regional Hub',
    'Registration Date',
    'Account Status',
    'Verification Status'
];


// Convert users into CSV rows
function prepareUserRows(users) {
    return users.map(user => [
        user.id,
        user.name,
        user.email,
        user.institution,
        user.category,
        user.hub,
        user.joined,
        formatUserStatus(user.account_status),
        formatUserStatus(user.verification_status)
    ]);
}


// Export filtered users
export function exportUsersToCSV() {
    if (usersState.filteredUsers.length === 0) {
        alert('There are no users to export.');
        return;
    }

    const date = new Date().toISOString().slice(0, 10);

    downloadCSV(
        exportHeaders,
        prepareUserRows(usersState.filteredUsers),
        `careerfair-users-${date}.csv`
    );
}


// Export full directory
export function exportDirectoryToCSV() {
    if (usersState.usersData.length === 0) {
        alert('There are no user records to export.');
        return;
    }

    const date = new Date().toISOString().slice(0, 10);

    downloadCSV(
        exportHeaders,
        prepareUserRows(usersState.usersData),
        `careerfair-full-directory-${date}.csv`
    );
}


// Export selected users
export function exportSelectedUsersToCSV(renderUsers) {
    const selectedUsers = usersState.usersData.filter(user =>
        usersState.selectedUserIds.has(String(user.id))
    );

    if (selectedUsers.length === 0) {
        alert('Please select at least one user to export.');
        return;
    }

    const date = new Date().toISOString().slice(0, 10);

    downloadCSV(
        exportHeaders,
        prepareUserRows(selectedUsers),
        `careerfair-selected-users-${date}.csv`
    );

    usersState.selectedUserIds.clear();
    renderUsers(usersState.filteredUsers);
}


// Initialize export interactions
export function initializeUserExport() {
    const exportButton = document.getElementById('export-users');

    if (!exportButton) return;

    exportButton.addEventListener('click', exportUsersToCSV);

    const exportDirectoryButton = document.getElementById(
        'export-directory'
    );

    if (exportDirectoryButton) {
        exportDirectoryButton.addEventListener(
            'click',
            exportDirectoryToCSV
        );
    }
}