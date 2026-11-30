import { usersState } from './users-data.js';
import { applyDirectoryFilters } from './users-directory.js';

// Store the user awaiting deletion
let userPendingDeletion = null;


// Open delete confirmation modal
export function openDeleteUserModal(userId) {
    const user = usersState.usersData.find(
        user => user.id === Number(userId)
    );

    if (!user) return;

    userPendingDeletion = user.id;

    const modal = document.getElementById('delete-user-modal');
    const userName = document.getElementById('delete-user-name');

    if (!modal || !userName) return;

    userName.textContent = user.name;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    lucide.createIcons();
}


// Close delete confirmation modal
export function closeDeleteUserModal() {
    const modal = document.getElementById('delete-user-modal');

    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');

    userPendingDeletion = null;
}


// Confirm user deletion
function confirmUserDeletion(renderUsers) {
    if (userPendingDeletion === null) return;

    const userIndex = usersState.usersData.findIndex(
        user => user.id === userPendingDeletion
    );

    if (userIndex === -1) return;

    usersState.usersData.splice(userIndex, 1);

    closeDeleteUserModal();

    // Refresh directory using active filters
    applyDirectoryFilters(renderUsers);
}


// Initialize delete functionality
export function initializeUserDeletion(renderUsers) {
    const tableBody = document.getElementById('users-table-body');

    const cancelButton = document.getElementById('cancel-delete-user');
    const confirmButton = document.getElementById('confirm-delete-user');
    const modal = document.getElementById('delete-user-modal');

    if (!tableBody || !modal) return;

    // Handle trash-can clicks
    tableBody.addEventListener('click', event => {
        const button = event.target.closest('[data-delete-user-id]');

        if (!button) return;

        openDeleteUserModal(button.dataset.deleteUserId);
    });

    // Cancel deletion
    cancelButton?.addEventListener('click', closeDeleteUserModal);

    // Confirm deletion
    confirmButton?.addEventListener('click', () => {
        confirmUserDeletion(renderUsers);
    });

    // Close when clicking outside the modal
    modal.addEventListener('click', event => {
        if (event.target === modal) {
            closeDeleteUserModal();
        }
    });
}