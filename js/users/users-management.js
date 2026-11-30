import { usersState } from './users-data.js';
import { resetDirectoryFilters } from './users-directory.js';

// Open Add User Modal
export function openAddUserModal() {
    const modal = document.getElementById('add-user-modal');

    if (!modal) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close Add User Modal
export function closeAddUserModal() {
    const modal = document.getElementById('add-user-modal');

    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Initialize Add User Modal Events
export function initializeAddUser(renderUsers) {
    const openButton = document.getElementById('open-add-user');
    const closeButton = document.getElementById('close-add-user');
    const cancelButton = document.getElementById('cancel-add-user');
    const modal = document.getElementById('add-user-modal');
    const addUserForm = document.getElementById('add-user-form');

    if (!modal) {
        console.error('Add User modal was not found.');
        return;
    }

    if (openButton) {
        openButton.onclick = openAddUserModal;
    }

    if (closeButton) {
        closeButton.onclick = closeAddUserModal;
    }

    if (cancelButton) {
        cancelButton.onclick = closeAddUserModal;
    }

    modal.onclick = function(event) {
        if (event.target === modal) {
            closeAddUserModal();
        }
    };

    if (addUserForm) {
        addUserForm.addEventListener('submit', event => {
            handleAddUserSubmit(event, renderUsers);
        });
    }
}

// Handle Add User Form Submission
function handleAddUserSubmit(event, renderUsers) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    // Collect form information
    const name = formData.get('name').trim();
    const email = formData.get('email').trim().toLowerCase();
    const phone = formData.get('phone').trim();
    const category = formData.get('category');
    const institution = formData.get('institution').trim();
    const hub = formData.get('hub');

    // Check for duplicate email addresses
    const emailExists = usersState.usersData.some(user =>
        user.email.toLowerCase() === email
    );

    if (emailExists) {
        alert('A user with this email address already exists.');
        return;
    }

    // Generate a unique local ID
    const newUserId = Math.max(
        0,
        ...usersState.usersData.map(user => user.id)
    ) + 1;

    // Format registration date
    const joined = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

    // Create the new user record
    const newUser = {
        id: newUserId,
        name,
        email,
        phone,
        institution,
        category,
        hub,
        joined,
        account_status: 'pending_activation',
        verification_status: 'pending'
    };

    // Add the record to the local dataset
    usersState.usersData.push(newUser);

    // Reset directory filters and refresh the directory
    resetDirectoryFilters(renderUsers);

    // Close and reset the form
    form.reset();
    closeAddUserModal();

    // Display confirmation
    alert(
        'Account record added successfully! ' +
        'The activation invitation will be implemented during backend integration.'
    );
}
