import { boothsState } from './booths-data.js';
import { eventsState } from '../events/events-data.js';

// Apply Booths directory filters
export function applyBoothFilters(renderBooths) {

    const searchTerm = boothsState.activeSearchTerm.toLowerCase();
    const activeStatus = boothsState.activeStatus;

    boothsState.filteredBooths = boothsState.boothsData.filter(booth => {

        const event = eventsState.eventsData.find(
            item => item.id === booth.eventId
        );

        const matchesSearch =
            booth.boothNumber.toLowerCase().includes(searchTerm) ||
            booth.location.toLowerCase().includes(searchTerm) ||
            booth.exhibitor.toLowerCase().includes(searchTerm) ||
            (event?.name || '').toLowerCase().includes(searchTerm);

        const matchesStatus =
            activeStatus === 'all' ||
            booth.status === activeStatus;

        return matchesSearch && matchesStatus;
    });

    boothsState.currentPage = 1;

    renderBooths(boothsState.filteredBooths);
}

// Initialize Booth search
export function initializeBoothSearch(renderBooths) {

    const searchInput = document.getElementById('booth-search');

    searchInput?.addEventListener('input', () => {

        boothsState.activeSearchTerm = searchInput.value.trim();

        applyBoothFilters(renderBooths);
    });
}

// Initialize Booth status filter
export function initializeBoothStatusFilter(renderBooths) {

    const statusFilter = document.getElementById('booth-status-filter');

    statusFilter?.addEventListener('change', () => {

        boothsState.activeStatus = statusFilter.value;

        applyBoothFilters(renderBooths);
    });
}

// Reset all Booth directory filters
export function resetBoothFilters(renderBooths) {

    boothsState.activeSearchTerm = '';
    boothsState.activeStatus = 'all';

    const searchInput = document.getElementById('booth-search');
    const statusFilter = document.getElementById('booth-status-filter');

    if (searchInput) searchInput.value = '';
    if (statusFilter) statusFilter.value = 'all';

    applyBoothFilters(renderBooths);
}

// Initialize filter reset button
export function initializeBoothFilterReset(renderBooths) {

    document.getElementById('reset-booth-filters')
        ?.addEventListener('click', () => {

            resetBoothFilters(renderBooths);
        });
}