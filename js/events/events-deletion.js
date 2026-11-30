import { eventsState } from './events-data.js';

// Open the Delete Event modal
function openDeleteEventModal(eventId) {
    const event = eventsState.eventsData.find(
        item => item.id === Number(eventId)
    );

    if (!event) return;

    document.getElementById('delete-event-name').textContent =
        event.name;

    document.getElementById('confirm-delete-event').dataset.eventId =
        event.id;

    const modal = document.getElementById('delete-event-modal');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close the Delete Event modal
function closeDeleteEventModal() {
    const modal = document.getElementById('delete-event-modal');

    modal.classList.add('hidden');
    modal.classList.remove('flex');

    document.getElementById('confirm-delete-event').dataset.eventId = '';
}

// Initialize event deletion
export function initializeEventDeletion(
    renderEvents,
    applyEventFilters,
    updateEventStats
) {
    const tableBody = document.getElementById('events-table-body');
    const cancelButton = document.getElementById('cancel-delete-event');
    const confirmButton = document.getElementById('confirm-delete-event');

    // Open confirmation modal
    tableBody?.addEventListener('click', event => {
        const deleteButton = event.target.closest('[data-delete-event-id]');

        if (!deleteButton) return;

        openDeleteEventModal(deleteButton.dataset.deleteEventId);
    });

    // Cancel deletion
    cancelButton?.addEventListener('click', closeDeleteEventModal);

    // Confirm deletion
    confirmButton?.addEventListener('click', () => {
        const eventId = Number(confirmButton.dataset.eventId);

        if (!eventId) return;

        eventsState.eventsData = eventsState.eventsData.filter(
            event => event.id !== eventId
        );

        // Refresh statistics and directory
        updateEventStats();
        applyEventFilters(renderEvents);

        closeDeleteEventModal();
    });

    // Close modal when clicking outside its content
    document.getElementById('delete-event-modal')?.addEventListener('click', event => {
        if (event.target.id === 'delete-event-modal') {
            closeDeleteEventModal();
        }
    });
}