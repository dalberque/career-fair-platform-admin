
import { eventsState } from './events-data.js';

// Render pagination controls
export function renderEventPagination(totalRecords, renderEvents) {
    const controls = document.getElementById('events-pagination-controls');

    if (!controls) return;

    const totalPages = Math.ceil(totalRecords / eventsState.eventsPerPage);

    if (totalPages <= 1) {
        controls.innerHTML = '';
        return;
    }

    let paginationHTML = `
        <button
            type="button"
            data-event-page="${eventsState.currentPage - 1}"
            ${eventsState.currentPage === 1 ? 'disabled' : ''}
            class="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
            Previous
        </button>
    `;

    for (let page = 1; page <= totalPages; page++) {
        paginationHTML += `
            <button
                type="button"
                data-event-page="${page}"
                class="rounded-lg border px-3 py-2 text-sm ${
                    page === eventsState.currentPage
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }"
            >
                ${page}
            </button>
        `;
    }

    paginationHTML += `
        <button
            type="button"
            data-event-page="${eventsState.currentPage + 1}"
            ${eventsState.currentPage === totalPages ? 'disabled' : ''}
            class="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
            Next
        </button>
    `;

    controls.innerHTML = paginationHTML;

    controls.querySelectorAll('[data-event-page]').forEach(button => {
        button.addEventListener('click', () => {
            const selectedPage = Number(button.dataset.eventPage);

            if (
                selectedPage < 1 ||
                selectedPage > totalPages ||
                selectedPage === eventsState.currentPage
            ) {
                return;
            }

            eventsState.currentPage = selectedPage;
            renderEvents(eventsState.filteredEvents);

            renderEventPagination(
                eventsState.filteredEvents.length,
                renderEvents
            );
        });
    });
}

// Initialize event pagination
export function initializeEventPagination(renderEvents) {
    const controls = document.getElementById('events-pagination-controls');

    if (!controls) return;

    renderEventPagination(
        eventsState.filteredEvents.length,
        renderEvents
    );
}
