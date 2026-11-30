import { usersState } from './users-data.js';

// Update selection indicators and bulk actions toolbar
export function updateUserSelectionUI() {
    const tableBody = document.getElementById('users-table-body');

    const selectAllCheckbox = document.getElementById(
        'select-current-page-users'
    );

    const toolbar = document.getElementById('bulk-actions-toolbar');
    const selectedCount = document.getElementById('selected-users-count');

    if (!tableBody || !selectAllCheckbox) return;

    const checkboxes = [
        ...tableBody.querySelectorAll('.user-selection-checkbox')
    ];

    const selectedOnCurrentPage = checkboxes.filter(
        checkbox => usersState.selectedUserIds.has(
            checkbox.dataset.selectUserId
        )
    ).length;

    // Update header checkbox
    selectAllCheckbox.checked =
        checkboxes.length > 0 &&
        selectedOnCurrentPage === checkboxes.length;

    selectAllCheckbox.indeterminate =
        selectedOnCurrentPage > 0 &&
        selectedOnCurrentPage < checkboxes.length;

    // Update bulk actions toolbar
    const totalSelected = usersState.selectedUserIds.size;

    if (toolbar) {
        toolbar.classList.toggle('hidden', totalSelected === 0);
    }

    if (selectedCount) {
        selectedCount.textContent = totalSelected;
    }
}

// Initialize user selection
export function initializeUserSelection(renderUsers, actions) {
    const tableBody = document.getElementById('users-table-body');

    const selectAllCheckbox = document.getElementById(
        'select-current-page-users'
    );

    if (!tableBody || !selectAllCheckbox) return;

    // Handle individual user selection
    tableBody.addEventListener('change', event => {
        if (!event.target.matches('.user-selection-checkbox')) return;

        const userId = event.target.dataset.selectUserId;

        if (event.target.checked) {
            usersState.selectedUserIds.add(userId);
        } else {
            usersState.selectedUserIds.delete(userId);
        }

        updateUserSelectionUI();
    });

    // Clear all selected users
    const clearSelectionButton = document.getElementById(
        'clear-user-selection'
    );

    if (clearSelectionButton) {
        clearSelectionButton.addEventListener('click', () => {
            usersState.selectedUserIds.clear();
            renderUsers(usersState.filteredUsers);
        });
    }

    // Register bulk action listeners once
    const bulkActions = [
        ['bulk-approve-users', actions.bulkApproveUsers],
        ['bulk-reject-users', actions.bulkRejectUsers],
        ['bulk-suspend-users', actions.bulkSuspendUsers],
        ['bulk-reactivate-users', actions.bulkReactivateUsers],
        ['bulk-delete-users', actions.bulkDeleteUsers],
        ['bulk-export-users', () => actions.exportSelectedUsersToCSV(renderUsers)]
    ];

    bulkActions.forEach(([elementId, callback]) => {
        const button = document.getElementById(elementId);

        if (button) {
            button.addEventListener('click', callback);
        }
    });

    // Handle selecting or deselecting the current page
    selectAllCheckbox.addEventListener('change', () => {
        const checkboxes = tableBody.querySelectorAll(
            '.user-selection-checkbox'
        );

        checkboxes.forEach(checkbox => {
            const userId = checkbox.dataset.selectUserId;

            if (selectAllCheckbox.checked) {
                usersState.selectedUserIds.add(userId);
            } else {
                usersState.selectedUserIds.delete(userId);
            }

            checkbox.checked = selectAllCheckbox.checked;
        });

        updateUserSelectionUI();
    });

    updateUserSelectionUI();
}
