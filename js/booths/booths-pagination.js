import { boothsState } from './booths-data.js';

// Render Booths pagination controls
export function renderBoothPagination(totalRecords, renderBooths) {

    const controls = document.getElementById(
        'booths-pagination-controls'
    );

    const paginationInfo = document.getElementById(
        'booths-pagination-info'
    );

    if (!controls || !paginationInfo) return;

    const totalPages = Math.ceil(
        totalRecords / boothsState.boothsPerPage
    );

    const currentPage = boothsState.currentPage;

    if (totalRecords === 0) {
        paginationInfo.textContent = 'Showing 0 of 0 booths';
        controls.innerHTML = '';
        return;
    }

    const startRecord =
        (currentPage - 1) * boothsState.boothsPerPage + 1;

    const endRecord = Math.min(
        currentPage * boothsState.boothsPerPage,
        totalRecords
    );

    paginationInfo.textContent =
        `Showing ${startRecord}-${endRecord} of ${totalRecords} booths`;

    controls.innerHTML = `
        <button
            type="button"
            data-booth-page="${currentPage - 1}"
            ${currentPage === 1 ? 'disabled' : ''}
            class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
            Previous
        </button>

        <span class="px-3 text-xs text-gray-600">
            Page ${currentPage} of ${totalPages}
        </span>

        <button
            type="button"
            data-booth-page="${currentPage + 1}"
            ${currentPage === totalPages ? 'disabled' : ''}
            class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
            Next
        </button>
    `;

    controls.querySelectorAll('[data-booth-page]').forEach(button => {

        button.addEventListener('click', () => {

            const nextPage = Number(button.dataset.boothPage);

            if (nextPage < 1 || nextPage > totalPages) return;

            boothsState.currentPage = nextPage;

            renderBooths(boothsState.filteredBooths);
        });
    });
}

// Initialize Booths pagination
export function initializeBoothPagination(renderBooths) {

    boothsState.currentPage = 1;

    renderBooths(boothsState.filteredBooths);
}