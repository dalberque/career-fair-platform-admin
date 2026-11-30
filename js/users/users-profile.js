import { usersState } from './users-data.js';

// Open an individual user's profile
export function openUserProfile(userId) {
    const user = usersState.usersData.find(
        user => user.id === Number(userId)
    );

    if (!user) {
        console.warn('User record not found.');
        return;
    }

    const modal = document.getElementById('user-profile-modal');
    const profileContent = document.getElementById('user-profile-content');

    if (!modal || !profileContent) {
        console.warn('User profile modal not found.');
        return;
    }

    let accountActions = '';

    if (user.account_status === 'active') {
        accountActions = `
            <button type="button" data-account-action="suspend"
                data-user-id="${user.id}"
                class="rounded-lg bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700 hover:bg-yellow-200">
                Suspend Account
            </button>

            <button type="button" data-account-action="deactivate"
                data-user-id="${user.id}"
                class="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200">
                Deactivate Account
            </button>
        `;
    } else if (user.account_status === 'suspended') {
        accountActions = `
            <button type="button" data-account-action="reactivate"
                data-user-id="${user.id}"
                class="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-200">
                Reactivate Account
            </button>

            <button type="button" data-account-action="deactivate"
                data-user-id="${user.id}"
                class="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200">
                Deactivate Account
            </button>
        `;
    } else if (user.account_status === 'pending_activation') {
        accountActions = `
            <button type="button" data-account-action="deactivate"
                data-user-id="${user.id}"
                class="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200">
                Deactivate Account
            </button>
        `;
    }

    let verificationActions = '';

    if (user.verification_status === 'pending') {
        verificationActions = `
            <button type="button" data-verification-action="approve"
                data-user-id="${user.id}"
                class="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-200">
                Approve Verification
            </button>

            <button type="button" data-verification-action="reject"
                data-user-id="${user.id}"
                class="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200">
                Reject Verification
            </button>
        `;
    } else if (user.verification_status === 'rejected') {
        verificationActions = `
            <button type="button" data-verification-action="approve"
                data-user-id="${user.id}"
                class="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-200">
                Approve Verification
            </button>
        `;
    }

    profileContent.innerHTML = `
        <div class="space-y-6">
            <div class="flex items-center gap-4">
                <div class="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-semibold text-blue-700">
                    ${user.name.charAt(0).toUpperCase()}
                </div>

                <div>
                    <h3 class="text-lg font-semibold text-gray-900">
                        ${user.name}
                    </h3>

                    <p class="text-sm text-gray-500">
                        ${user.email}
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        Institution / Company
                    </p>
                    <p class="mt-1 text-sm font-medium text-gray-800">
                        ${user.institution}
                    </p>
                </div>

                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        Account Category
                    </p>
                    <p class="mt-1 text-sm font-medium text-gray-800 capitalize">
                        ${user.category.replace('-', ' ')}
                    </p>
                </div>

                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        Regional Hub
                    </p>
                    <p class="mt-1 text-sm font-medium text-gray-800 capitalize">
                        ${user.hub.replace('-', ' ')}
                    </p>
                </div>

                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        Registration Date
                    </p>
                    <p class="mt-1 text-sm font-medium text-gray-800">
                        ${user.joined}
                    </p>
                </div>

                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        Account Status
                    </p>

                    <span class="mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        user.account_status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : user.account_status === 'suspended'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-yellow-100 text-yellow-700'
                    }">
                        ${user.account_status.charAt(0).toUpperCase() + user.account_status.slice(1)}
                    </span>
                </div>

                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        Verification Status
                    </p>

                    <span class="mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        user.verification_status === 'verified'
                            ? 'bg-green-100 text-green-700'
                            : user.verification_status === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                    }">
                        ${user.verification_status.charAt(0).toUpperCase() + user.verification_status.slice(1)}
                    </span>
                </div>

                <div>
                    <p class="text-xs font-medium uppercase text-gray-400">
                        User ID
                    </p>
                    <p class="mt-1 text-sm font-medium text-gray-800">
                        #${user.id}
                    </p>
                </div>
            </div>
        </div>

        <div class="border-t border-gray-100 pt-5">
            <h4 class="text-sm font-semibold text-gray-900">
                Verification Management
            </h4>

            <p class="mt-1 text-sm text-gray-500">
                Review and manage this user's verification status.
            </p>

            <div class="mt-4 flex flex-wrap gap-3">
                ${
                    verificationActions ||
                    '<p class="text-sm text-green-700">This user has been verified.</p>'
                }
            </div>
        </div>

        <div class="border-t border-gray-100 pt-5">
            <h4 class="text-sm font-semibold text-gray-900">
                Account Management
            </h4>

            <p class="mt-1 text-sm text-gray-500">
                Manage access to this user's account.
            </p>

            <div class="mt-4 flex flex-wrap gap-3">
                ${accountActions}
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    lucide.createIcons();
}

// Close user profile modal
export function closeUserProfile() {
    const modal = document.getElementById('user-profile-modal');

    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Initialize user profile interactions
export function initializeUserProfile() {
    const tableBody = document.getElementById('users-table-body');
    const modal = document.getElementById('user-profile-modal');

    if (!tableBody || !modal) return;

    tableBody.addEventListener('click', event => {
        const button = event.target.closest('[data-user-id]');

        if (!button) return;

        openUserProfile(button.dataset.userId);
    });

    const closeButtons = [
        document.getElementById('close-user-profile'),
        document.getElementById('close-user-profile-footer')
    ];

    closeButtons.forEach(button => {
        button?.addEventListener('click', closeUserProfile);
    });

    modal.addEventListener('click', event => {
        if (event.target === modal) {
            closeUserProfile();
        }
    });
}
