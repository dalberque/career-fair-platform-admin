import { usersState } from './users-data.js';
import { applyDirectoryFilters } from './users-directory.js';
import { openUserProfile } from './users-profile.js';


// Update an individual account status
function updateAccountStatus(userId, newStatus, renderUsers) {
    const user = usersState.usersData.find(
        user => user.id === Number(userId)
    );

    if (!user) {
        console.warn('User record not found.');
        return;
    }

    const allowedTransitions = {
        active: ['suspended', 'deactivated'],
        suspended: ['active', 'deactivated'],
        pending_activation: ['deactivated'],
        deactivated: []
    };

    if (!allowedTransitions[user.account_status]?.includes(newStatus)) {
        alert('This account status change is not allowed.');
        return;
    }

    const statusLabels = {
        active: 'Active',
        suspended: 'Suspended',
        deactivated: 'Deactivated'
    };

    const confirmed = confirm(
        `Are you sure you want to change ${user.name}'s account status to ${statusLabels[newStatus]}?`
    );

    if (!confirmed) return;

    user.account_status = newStatus;

    openUserProfile(user.id);
    applyDirectoryFilters(renderUsers);

    alert(`Account status updated to ${statusLabels[newStatus]}.`);
}


// Update an individual verification status
function updateVerificationStatus(userId, newStatus, renderUsers) {
    const user = usersState.usersData.find(
        user => user.id === Number(userId)
    );

    if (!user) {
        console.warn('User record not found.');
        return;
    }

    const allowedTransitions = {
        pending: ['verified', 'rejected'],
        rejected: ['verified'],
        verified: []
    };

    if (!allowedTransitions[user.verification_status]?.includes(newStatus)) {
        alert('This verification status change is not allowed.');
        return;
    }

    const statusLabels = {
        verified: 'Verified',
        rejected: 'Rejected'
    };

    const confirmed = confirm(
        `Are you sure you want to mark ${user.name} as ${statusLabels[newStatus]}?`
    );

    if (!confirmed) return;

    user.verification_status = newStatus;

    openUserProfile(user.id);
    applyDirectoryFilters(renderUsers);

    alert(`Verification status updated to ${statusLabels[newStatus]}.`);
}


// Bulk approval
function bulkApproveUsers(renderUsers) {
    const selectedUsers = usersState.usersData.filter(user =>
        usersState.selectedUserIds.has(String(user.id))
    );

    const eligibleUsers = selectedUsers.filter(user =>
        user.verification_status === 'pending'
    );

    if (eligibleUsers.length === 0) {
        alert('No selected users are awaiting verification.');
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to approve ${eligibleUsers.length} selected user(s)?`
    );

    if (!confirmed) return;

    eligibleUsers.forEach(user => {
        user.verification_status = 'verified';
    });

    usersState.selectedUserIds.clear();

    applyDirectoryFilters(renderUsers);

    alert(`Successfully approved ${eligibleUsers.length} user(s).`);
}


// Bulk rejection
function bulkRejectUsers(renderUsers) {
    const selectedUsers = usersState.usersData.filter(user =>
        usersState.selectedUserIds.has(String(user.id))
    );

    const eligibleUsers = selectedUsers.filter(user =>
        user.verification_status === 'pending'
    );

    if (eligibleUsers.length === 0) {
        alert('No selected users are awaiting verification.');
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to reject ${eligibleUsers.length} selected user(s)?`
    );

    if (!confirmed) return;

    eligibleUsers.forEach(user => {
        user.verification_status = 'rejected';
    });

    usersState.selectedUserIds.clear();

    applyDirectoryFilters(renderUsers);

    alert(`Successfully rejected ${eligibleUsers.length} user(s).`);
}


// Bulk suspension
function bulkSuspendUsers(renderUsers) {
    const selectedUsers = usersState.usersData.filter(user =>
        usersState.selectedUserIds.has(String(user.id))
    );

    const eligibleUsers = selectedUsers.filter(user =>
        user.account_status === 'active'
    );

    if (eligibleUsers.length === 0) {
        alert('No selected active accounts are available for suspension.');
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to suspend ${eligibleUsers.length} account(s)?`
    );

    if (!confirmed) return;

    eligibleUsers.forEach(user => {
        user.account_status = 'suspended';
    });

    usersState.selectedUserIds.clear();

    applyDirectoryFilters(renderUsers);

    alert(`Successfully suspended ${eligibleUsers.length} account(s).`);
}


// Bulk reactivation
function bulkReactivateUsers(renderUsers) {
    const selectedUsers = usersState.usersData.filter(user =>
        usersState.selectedUserIds.has(String(user.id))
    );

    const eligibleUsers = selectedUsers.filter(user =>
        user.account_status === 'suspended'
    );

    if (eligibleUsers.length === 0) {
        alert('No selected suspended accounts are available for reactivation.');
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to reactivate ${eligibleUsers.length} account(s)?`
    );

    if (!confirmed) return;

    eligibleUsers.forEach(user => {
        user.account_status = 'active';
    });

    usersState.selectedUserIds.clear();

    applyDirectoryFilters(renderUsers);

    alert(`Successfully reactivated ${eligibleUsers.length} account(s).`);
}


// Bulk deletion
function bulkDeleteUsers(renderUsers) {
    const selectedUsers = usersState.usersData.filter(user =>
        usersState.selectedUserIds.has(String(user.id))
    );

    if (selectedUsers.length === 0) {
        alert('Please select at least one user to delete.');
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to delete ${selectedUsers.length} selected user(s)? This action cannot be undone.`
    );

    if (!confirmed) return;

    const selectedIds = new Set(
        selectedUsers.map(user => String(user.id))
    );

    usersState.usersData = usersState.usersData.filter(user =>
        !selectedIds.has(String(user.id))
    );

    usersState.selectedUserIds.clear();
    usersState.currentPage = 1;

    applyDirectoryFilters(renderUsers);

    alert(`Successfully deleted ${selectedUsers.length} user(s).`);
}


// Initialize verification management
export function initializeVerificationManagement(renderUsers) {
    const profileContent = document.getElementById('user-profile-content');

    if (!profileContent) return;

    profileContent.addEventListener('click', event => {
        const button = event.target.closest('[data-verification-action]');

        if (!button) return;

        const statusMap = {
            approve: 'verified',
            reject: 'rejected'
        };

        const newStatus = statusMap[button.dataset.verificationAction];

        if (!newStatus) return;

        updateVerificationStatus(button.dataset.userId, newStatus, renderUsers);
    });
}


// Initialize account management
export function initializeAccountManagement(renderUsers) {
    const profileContent = document.getElementById('user-profile-content');

    if (!profileContent) return;

    profileContent.addEventListener('click', event => {
        const button = event.target.closest('[data-account-action]');

        if (!button) return;

        const statusMap = {
            suspend: 'suspended',
            reactivate: 'active',
            deactivate: 'deactivated'
        };

        const newStatus = statusMap[button.dataset.accountAction];

        if (!newStatus) return;

        updateAccountStatus(button.dataset.userId, newStatus, renderUsers);
    });
}


// Provide bulk actions to the central users module
export function getBulkUserActions(renderUsers) {
    return {
        bulkApproveUsers: () => bulkApproveUsers(renderUsers),
        bulkRejectUsers: () => bulkRejectUsers(renderUsers),
        bulkSuspendUsers: () => bulkSuspendUsers(renderUsers),
        bulkReactivateUsers: () => bulkReactivateUsers(renderUsers),
        bulkDeleteUsers: () => bulkDeleteUsers(renderUsers)
    };
}