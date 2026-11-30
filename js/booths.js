import { boothsState } from './booths/booths-data.js';

import {
    renderBoothPagination
} from './booths/booths-pagination.js';

import {
    applyBoothFilters,
    initializeBoothSearch,
    initializeBoothStatusFilter,
    initializeBoothFilterReset
} from './booths/booths-directory.js';

import {
    initializeBoothSelection,
    updateBoothSelectionUI
} from './booths/booths-selection.js';

import { eventsState } from './events/events-data.js';

// Update Booth statistics
function updateBoothStats() {

    const total = boothsState.boothsData.length;

    const available = boothsState.boothsData.filter(
        booth => booth.status === 'available'
    ).length;

    const allocated = boothsState.boothsData.filter(
        booth => booth.status === 'allocated'
    ).length;

    const unavailable = boothsState.boothsData.filter(
        booth => booth.status === 'unavailable'
    ).length;

    document.getElementById('total-booths-count').textContent = total;
    document.getElementById('available-booths-count').textContent = available;
    document.getElementById('allocated-booths-count').textContent = allocated;
    document.getElementById('unavailable-booths-count').textContent = unavailable;
}

// Format Booth status
function getBoothStatusClass(status) {

    const classes = {
        available: 'bg-green-50 text-green-700',
        allocated: 'bg-blue-50 text-blue-700',
        unavailable: 'bg-orange-50 text-orange-700'
    };

    return classes[status] || 'bg-gray-100 text-gray-600';
}

// Render Booth directory
function renderBooths(booths) {

    const tableBody = document.getElementById('booths-table-body');
    const emptyState = document.getElementById('booths-empty-state');

    if (!tableBody || !emptyState) return;

    const totalRecords = booths.length;

    const startIndex =
        (boothsState.currentPage - 1) * boothsState.boothsPerPage;

    const paginatedBooths = booths.slice(
        startIndex,
        startIndex + boothsState.boothsPerPage
    );

    if (totalRecords === 0) {

        tableBody.innerHTML = '';
        emptyState.classList.remove('hidden');

        renderBoothPagination(0, renderBooths);
        updateBoothSelectionUI();

        return;
    }

    emptyState.classList.add('hidden');

    tableBody.innerHTML = paginatedBooths.map(booth => {

        const event = eventsState.eventsData.find(
            item => item.id === booth.eventId
        );

        const statusLabel =
            booth.status.charAt(0).toUpperCase() +
            booth.status.slice(1);

        return `
            <tr class="transition hover:bg-gray-50">

                <td class="px-5 py-4">
                    <input
                        type="checkbox"
                        data-select-booth-id="${booth.id}"
                        ${boothsState.selectedBoothIds.has(booth.id) ? 'checked' : ''}
                        class="booth-row-checkbox h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        aria-label="Select booth ${booth.boothNumber}"
                    >
                </td>

                <td class="px-5 py-4">
                    <span class="font-semibold text-gray-900">
                        ${booth.boothNumber}
                    </span>
                </td>

                <td class="px-5 py-4">
                    <span class="text-gray-700">
                        ${event?.name || 'Event unavailable'}
                    </span>
                </td>

                <td class="px-5 py-4 text-gray-600">
                    ${booth.location}
                </td>

                <td class="px-5 py-4 text-gray-600">
                    ${booth.size}
                </td>

                <td class="px-5 py-4 text-gray-600">
                    ${booth.exhibitor || 'Unassigned'}
                </td>

                <td class="px-5 py-4">
                    <span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getBoothStatusClass(booth.status)}">
                        ${statusLabel}
                    </span>
                </td>

                <td class="px-5 py-4">
                    <div class="flex items-center justify-end gap-2">

                        <button
                            type="button"
                            data-view-booth-id="${booth.id}"
                            class="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                            title="View booth"
                        >
                            <i data-lucide="eye" class="h-4 w-4"></i>
                        </button>

                        <button
                            type="button"
                            data-edit-booth-id="${booth.id}"
                            class="rounded-lg p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-600"
                            title="Edit booth"
                        >
                            <i data-lucide="pencil" class="h-4 w-4"></i>
                        </button>

                        <button
                            type="button"
                            data-delete-booth-id="${booth.id}"
                            class="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                            title="Delete booth"
                        >
                            <i data-lucide="trash-2" class="h-4 w-4"></i>
                        </button>

                    </div>
                </td>

            </tr>
        `;
    }).join('');

    renderBoothPagination(totalRecords, renderBooths);

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    updateBoothSelectionUI();
}

// Initialize Booths page
function initializeBoothsPage() {

    updateBoothStats();

    applyBoothFilters(renderBooths);

    initializeBoothSearch(renderBooths);
    initializeBoothStatusFilter(renderBooths);
    initializeBoothFilterReset(renderBooths);

    initializeBoothSelection(renderBooths);
}

// Expose initialization function to navigation.js
window.initializeBoothsPage = initializeBoothsPage;