
import { eventsState } from './events-data.js';

// Apply all active directory filters
export function applyEventFilters(renderEvents) {
    let filteredEvents = [...eventsState.eventsData];

    // Search by event name or venue
    if (eventsState.activeSearchTerm) {
        const searchTerm = eventsState.activeSearchTerm.toLowerCase();

        filteredEvents = filteredEvents.filter(event =>
            event.name.toLowerCase().includes(searchTerm) ||
            event.venue.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by event status
    if (eventsState.activeStatus !== 'all') {
        filteredEvents = filteredEvents.filter(event =>
            event.status === eventsState.activeStatus
        );
    }

    // Filter by event date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (eventsState.activeDateFilter === 'upcoming') {
        filteredEvents = filteredEvents.filter(event => {
            const eventDate = new Date(`${event.date}T00:00:00`);
            return eventDate >= today;
        });
    }

    if (eventsState.activeDateFilter === 'past') {
        filteredEvents = filteredEvents.filter(event => {
            const eventDate = new Date(`${event.date}T00:00:00`);
            return eventDate < today;
        });
    }

    eventsState.filteredEvents = filteredEvents;
    eventsState.currentPage = 1;

    renderEvents(filteredEvents);
}

// Initialize event search
export function initializeEventSearch(renderEvents) {
    const searchInput = document.getElementById('event-search');

    if (!searchInput) return;

    searchInput.addEventListener('input', () => {
        eventsState.activeSearchTerm = searchInput.value.trim();
        applyEventFilters(renderEvents);
    });
}

// Initialize status filter
export function initializeEventStatusFilter(renderEvents) {
    const statusFilter = document.getElementById('event-status-filter');

    if (!statusFilter) return;

    statusFilter.addEventListener('change', () => {
        eventsState.activeStatus = statusFilter.value;
        applyEventFilters(renderEvents);
    });
}

// Initialize date filter
export function initializeEventDateFilter(renderEvents) {
    const dateFilter = document.getElementById('event-date-filter');

    if (!dateFilter) return;

    dateFilter.addEventListener('change', () => {
        eventsState.activeDateFilter = dateFilter.value;
        applyEventFilters(renderEvents);
    });
}

// Reset all event directory filters
export function initializeEventFilterReset(renderEvents) {
    const resetButton = document.getElementById('reset-event-filters');

    if (!resetButton) return;

    resetButton.addEventListener('click', () => {
        eventsState.activeSearchTerm = '';
        eventsState.activeStatus = 'all';
        eventsState.activeDateFilter = 'all';

        document.getElementById('event-search').value = '';
        document.getElementById('event-status-filter').value = 'all';
        document.getElementById('event-date-filter').value = 'all';

        applyEventFilters(renderEvents);
    });
}
