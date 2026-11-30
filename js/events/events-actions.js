import { eventsState } from './events-data.js';
import { updateEventSelectionUI } from './events-selection.js';

// Refresh the Events directory after a bulk action
function refreshEvents(renderEvents, applyEventFilters, updateEventStats) {
    eventsState.selectedEventIds.clear();

    updateEventStats();
    applyEventFilters(renderEvents);
    updateEventSelectionUI();
}

// Bulk publish selected draft events
function bulkPublishEvents(
    renderEvents,
    applyEventFilters,
    updateEventStats
) {
    const selectedEvents = eventsState.eventsData.filter(event =>
        eventsState.selectedEventIds.has(event.id)
    );

    const eligibleEvents = selectedEvents.filter(
        event => event.status === 'draft'
    );

    if (eligibleEvents.length === 0) {
        alert('No selected draft events are eligible for publishing.');
        return;
    }

    const confirmed = confirm(
        `Publish ${eligibleEvents.length} selected draft event(s)?`
    );

    if (!confirmed) return;

    eligibleEvents.forEach(event => {
        event.status = 'published';
    });

    refreshEvents(renderEvents, applyEventFilters, updateEventStats);

    alert(`${eligibleEvents.length} event(s) published successfully.`);
}

// Bulk cancel selected draft and published events
function bulkCancelEvents(
    renderEvents,
    applyEventFilters,
    updateEventStats
) {
    const selectedEvents = eventsState.eventsData.filter(event =>
        eventsState.selectedEventIds.has(event.id)
    );

    const eligibleEvents = selectedEvents.filter(event =>
        ['draft', 'published'].includes(event.status)
    );

    if (eligibleEvents.length === 0) {
        alert('No selected events are eligible for cancellation.');
        return;
    }

    const confirmed = confirm(
        `Cancel ${eligibleEvents.length} selected event(s)?`
    );

    if (!confirmed) return;

    eligibleEvents.forEach(event => {
        event.status = 'cancelled';
    });

    refreshEvents(renderEvents, applyEventFilters, updateEventStats);

    alert(`${eligibleEvents.length} event(s) cancelled successfully.`);
}

// Bulk delete selected events
function bulkDeleteEvents(
    renderEvents,
    applyEventFilters,
    updateEventStats
) {
    const selectedCount = eventsState.selectedEventIds.size;

    if (selectedCount === 0) {
        alert('Please select at least one event.');
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to delete ${selectedCount} selected event(s)? This action cannot be undone.`
    );

    if (!confirmed) return;

    eventsState.eventsData = eventsState.eventsData.filter(
        event => !eventsState.selectedEventIds.has(event.id)
    );

    refreshEvents(renderEvents, applyEventFilters, updateEventStats);

    alert(`${selectedCount} event(s) deleted successfully.`);
}

// Initialize Events bulk actions
export function initializeEventActions(
    renderEvents,
    applyEventFilters,
    updateEventStats
) {
    document.getElementById('bulk-publish-events')
        ?.addEventListener('click', () => {
            bulkPublishEvents(
                renderEvents,
                applyEventFilters,
                updateEventStats
            );
        });

    document.getElementById('bulk-cancel-events')
        ?.addEventListener('click', () => {
            bulkCancelEvents(
                renderEvents,
                applyEventFilters,
                updateEventStats
            );
        });

    // Bulk delete selected events
    document.getElementById('bulk-delete-events')
        ?.addEventListener('click', () => {
            bulkDeleteEvents(
                renderEvents,
                applyEventFilters,
                updateEventStats
            );
        });
}