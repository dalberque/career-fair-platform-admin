import { usersState } from './users-data.js';
//function that handles pagination rendering

export function renderPagination(totalRecords) {
    const paginationInfo = document.getElementById('pagination-info');
    const paginationPages = document.getElementById('pagination-pages');
    const previousButton = document.getElementById('previous-page');
    const nextButton = document.getElementById('next-page');

    if (!paginationInfo || !paginationPages || !previousButton || !nextButton) {
        return;
    }

    const totalPages = Math.ceil(totalRecords / usersState.usersPerPage);

    const startRecord = totalRecords === 0
        ? 0
        : (usersState.currentPage - 1) * usersState.usersPerPage + 1;

    const endRecord = Math.min(
        usersState.currentPage * usersState.usersPerPage,
        totalRecords
    );

    paginationInfo.textContent =
        `Showing ${startRecord}–${endRecord} of ${totalRecords} accounts`;

    // Previous and Next buttons
    previousButton.disabled = usersState.currentPage === 1;
    nextButton.disabled = usersState.currentPage >= totalPages;

    previousButton.className = usersState.currentPage === 1
        ? 'rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-400 disabled:cursor-not-allowed'
        : 'rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50';

    nextButton.className = usersState.currentPage >= totalPages
        ? 'rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-400 disabled:cursor-not-allowed'
        : 'rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50';

    // Display a maximum of five page numbers.
    const maxVisiblePages = 5;

    let startPage = Math.max(1, usersState.currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    startPage = Math.max(1, endPage - maxVisiblePages + 1);

    let pageButtons = '';

    for (let page = startPage; page <= endPage; page++) {
        pageButtons += `
            <button
                type="button"
                data-page="${page}"
                class="rounded-lg px-3 py-2 text-sm ${
                    page === usersState.currentPage
                        ? 'bg-blue-700 text-white'
                        : 'border border-gray-200 text-gray-700 hover:bg-gray-50'
                }"
                ${page === usersState.currentPage ? 'aria-current="page"' : ''}
            >
                ${page}
            </button>
        `;
    }

    paginationPages.innerHTML = pageButtons;
}

// function for the initialization of pagination
export function initializePagination(renderUsers) {
    const previousButton = document.getElementById('previous-page');
    const nextButton = document.getElementById('next-page');
    const paginationPages = document.getElementById('pagination-pages');
    const usersPerPageSelect = document.getElementById('users-per-page');

    if (!previousButton || !nextButton || !paginationPages || !usersPerPageSelect) {
        return;
    }

    previousButton.addEventListener('click', () => {
        if (usersState.currentPage > 1) {
            usersState.currentPage--;
            renderUsers(usersState.filteredUsers);
        }
    });

    nextButton.addEventListener('click', () => {
        const totalPages = Math.ceil(usersState.filteredUsers.length / usersState.usersPerPage);

        if (usersState.currentPage < totalPages) {
            usersState.currentPage++;
            renderUsers(usersState.filteredUsers);
        }
    });

    paginationPages.addEventListener('click', event => {
        const button = event.target.closest('[data-page]');

        if (!button) return;

        usersState.currentPage = Number(button.dataset.page);
        renderUsers(usersState.filteredUsers);
    });

    usersPerPageSelect.addEventListener('change', () => {
        usersState.usersPerPage = Number(usersPerPageSelect.value);
        usersState.currentPage = 1;

        renderUsers(usersState.filteredUsers);
    });
}