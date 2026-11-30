
import { eventsState } from './events/events-data.js';

import {
    renderEventPagination
} from './events/events-pagination.js';

import {
    applyEventFilters,
    initializeEventSearch,
    initializeEventStatusFilter,
    initializeEventDateFilter,
    initializeEventFilterReset
} from './events/events-directory.js';

import {
    initializeEventManagement
} from './events/events-management.js';

import {
    initializeEventDetails
} from './events/events-details.js';

import {
    initializeEventDeletion
} from './events/events-deletion.js';

import {
    initializeEventSelection,
    updateEventSelectionUI
} from './events/events-selection.js';

import {
    initializeEventActions
} from './events/events-actions.js';

// Update Events summary statistics
function updateEventStats() {
    const events = eventsState.eventsData;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvents = events.filter(event => {
        const eventDate = new Date(`${event.date}T00:00:00`);

        return event.status === 'published' && eventDate >= today;
    }).length;

    const ongoingEvents = events.filter(
        event => event.status === 'ongoing'
    ).length;

    const completedEvents = events.filter(
        event => event.status === 'completed'
    ).length;

    document.getElementById('total-events-count').textContent =
        events.length;

    document.getElementById('upcoming-events-count').textContent =
        upcomingEvents;

    document.getElementById('ongoing-events-count').textContent =
        ongoingEvents;

    document.getElementById('completed-events-count').textContent =
        completedEvents;
}


// Render events in the directory table
function renderEvents(events) {
    const tableBody = document.getElementById('events-table-body');
    const emptyState = document.getElementById('events-empty-state');

    if (!tableBody || !emptyState) {
        console.warn('Events directory elements not found.');
        return;
    }

    // Calculate records for the current page.
    const startIndex = (eventsState.currentPage - 1) * eventsState.eventsPerPage;
    const endIndex = startIndex + eventsState.eventsPerPage;

    const paginatedEvents = events.slice(startIndex, endIndex);

    // Update empty state.
    const tableContainer = tableBody.closest('.overflow-x-auto');

    if (events.length === 0) {
        tableContainer.classList.add('hidden');
        emptyState.classList.remove('hidden');

        tableBody.innerHTML = '';
    } else {
        tableContainer.classList.remove('hidden');
        emptyState.classList.add('hidden');
    }

    renderEventPagination(events.length, renderEvents);

    // Update pagination information.
    const paginationInfo = document.getElementById('events-pagination-info');

    if (paginationInfo) {
        const firstRecord = events.length === 0 ? 0 : startIndex + 1;
        const lastRecord = Math.min(endIndex, events.length);

        paginationInfo.textContent =
            `Showing ${firstRecord}-${lastRecord} of ${events.length} events`;
    }

    if (paginatedEvents.length === 0) {
        tableBody.innerHTML = '';
        updateEventSelectionUI();
        return;
    }

    tableBody.innerHTML = paginatedEvents.map(event => `
        <tr class="transition hover:bg-gray-50">
            <td class="px-5 py-4">
                <input
                    type="checkbox"
                    data-select-event-id="${event.id}"
                    ${eventsState.selectedEventIds.has(event.id) ? 'checked' : ''}
                    class="event-row-checkbox h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    aria-label="Select ${event.name}"
                >
            </td>

            <td class="px-5 py-4">
                <div class="font-medium text-gray-900">
                    ${event.name}
                </div>
                <div class="mt-1 text-xs text-gray-500">
                    Event #${event.id}
                </div>
            </td>

            <td class="px-5 py-4 text-sm text-gray-600">
                ${formatEventDate(event.date)}
            </td>

            <td class="px-5 py-4 text-sm text-gray-600">
                ${event.venue}
            </td>

            <td class="px-5 py-4 text-sm text-gray-600">
                ${Number(event.participants).toLocaleString()}
            </td>

            <td class="px-5 py-4">
                <span class="rounded-full px-2.5 py-1 text-xs font-medium ${getEventStatusClass(event.status)}">
                    ${event.status}
                </span>
            </td>

            <td class="px-5 py-4">
                <div class="flex items-center justify-end gap-2">

                    <button
                        type="button"
                        data-view-event-id="${event.id}"
                        class="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                        title="View event"
                    >
                        <i data-lucide="eye" class="h-4 w-4"></i>
                    </button>

                    <button
                        type="button"
                        data-edit-event-id="${event.id}"
                        class="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
                        title="Edit event"
                    >
                        <i data-lucide="pencil" class="h-4 w-4"></i>
                    </button>

                    <button
                        type="button"
                        data-delete-event-id="${event.id}"
                        class="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                        title="Delete event"
                    >
                        <i data-lucide="trash-2" class="h-4 w-4"></i>
                    </button>

                </div>
            </td>

        </tr>
    `).join('');

    // Refresh dynamically inserted icons.
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Refresh event selection toolbar
updateEventSelectionUI();

// Format event dates
function formatEventDate(dateString) {
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// Return styling based on event status
function getEventStatusClass(status) {
    const statusClasses = {
        draft: 'bg-gray-100 text-gray-700',
        published: 'bg-blue-100 text-blue-700',
        ongoing: 'bg-green-100 text-green-700',
        completed: 'bg-purple-100 text-purple-700',
        cancelled: 'bg-red-100 text-red-700'
    };

    return statusClasses[status] || 'bg-gray-100 text-gray-700';
}

// Initialize all Events page functionality
function initializeEventsPage() {
    updateEventStats();

    applyEventFilters(renderEvents);

    initializeEventSearch(renderEvents);
    initializeEventStatusFilter(renderEvents);
    initializeEventDateFilter(renderEvents);
    initializeEventFilterReset(renderEvents);

    initializeEventManagement(
        renderEvents,
        applyEventFilters,
        updateEventStats,
    );

    initializeEventDetails();

    initializeEventDeletion(
        renderEvents,
        applyEventFilters,
        updateEventStats
    );

    initializeEventSelection(renderEvents);

    initializeEventActions(
        renderEvents,
        applyEventFilters,
        updateEventStats
    );
}

// Expose initialization function to navigation.js
window.initializeEventsPage = initializeEventsPage;
