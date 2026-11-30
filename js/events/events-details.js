import { eventsState } from './events-data.js';

// Open the Event Details modal
function openEventDetails(eventId) {
    const event = eventsState.eventsData.find(
        item => item.id === Number(eventId)
    );

    if (!event) return;

    document.getElementById('detail-event-name').textContent =
        event.name;

    document.getElementById('detail-event-date').textContent =
        new Date(`${event.date}T00:00:00`).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });

    document.getElementById('detail-event-status').textContent =
        event.status.charAt(0).toUpperCase() + event.status.slice(1);

    document.getElementById('detail-event-venue').textContent =
        event.venue;

    document.getElementById('detail-event-participants').textContent =
        Number(event.participants).toLocaleString();

    document.getElementById('detail-event-description').textContent =
        event.description;

    const modal = document.getElementById('event-details-modal');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close the Event Details modal
function closeEventDetails() {
    const modal = document.getElementById('event-details-modal');

    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Initialize Event Details functionality
export function initializeEventDetails() {
    const tableBody = document.getElementById('events-table-body');

    const closeButton = document.getElementById('close-event-details');
    const footerCloseButton = document.getElementById('close-event-details-footer');

    // Handle View button clicks
    tableBody?.addEventListener('click', event => {
        const viewButton = event.target.closest('[data-view-event-id]');

        if (!viewButton) return;

        openEventDetails(viewButton.dataset.viewEventId);
    });

    // Close modal buttons
    closeButton?.addEventListener('click', closeEventDetails);
    footerCloseButton?.addEventListener('click', closeEventDetails);

    // Close modal when clicking outside its content
    document.getElementById('event-details-modal')?.addEventListener('click', event => {
        if (event.target.id === 'event-details-modal') {
            closeEventDetails();
        }
    });
}