
import { eventsState } from './events-data.js';

// Open the Add/Edit Event modal
function openEventModal() {
    const modal = document.getElementById('add-event-modal');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close the Add/Edit Event modal
function closeEventModal() {
    const modal = document.getElementById('add-event-modal');

    modal.classList.add('hidden');
    modal.classList.remove('flex');

    document.getElementById('event-form').reset();
    document.getElementById('event-id').value = '';

    document.getElementById('event-modal-title').textContent =
        'Create New Event';
}

// Reset the form for a new event
function prepareNewEvent() {
    document.getElementById('event-form').reset();
    document.getElementById('event-id').value = '';

    document.getElementById('event-modal-title').textContent =
        'Create New Event';

    openEventModal();
}

// Populate the form with an existing event
function prepareEditEvent(eventId) {
    const event = eventsState.eventsData.find(
        item => item.id === Number(eventId)
    );

    if (!event) return;

    document.getElementById('event-id').value = event.id;
    document.getElementById('event-name').value = event.name;
    document.getElementById('event-date').value = event.date;
    document.getElementById('event-venue').value = event.venue;
    document.getElementById('event-participants').value = event.participants;
    document.getElementById('event-status').value = event.status;
    document.getElementById('event-description').value = event.description;

    document.getElementById('event-modal-title').textContent =
        'Edit Event';

    openEventModal();
}

// Initialize event creation and editing
export function initializeEventManagement(
    renderEvents,
    applyEventFilters,
    updateEventStats
) {
    const addButton = document.getElementById('add-event-btn');
    const closeButton = document.getElementById('close-add-event');
    const cancelButton = document.getElementById('cancel-add-event');
    const eventForm = document.getElementById('event-form');
    const tableBody = document.getElementById('events-table-body');

    // Open the form for a new event
    addButton?.addEventListener('click', prepareNewEvent);

    // Close modal
    closeButton?.addEventListener('click', closeEventModal);
    cancelButton?.addEventListener('click', closeEventModal);

    // Handle edit button clicks
    tableBody?.addEventListener('click', event => {
        const editButton = event.target.closest('[data-edit-event-id]');

        if (!editButton) return;

        prepareEditEvent(editButton.dataset.editEventId);
    });

    // Save new or edited event
    eventForm?.addEventListener('submit', event => {
        event.preventDefault();

        const eventId = document.getElementById('event-id').value;

        const existingEvent = eventId
            ? eventsState.eventsData.find(item => item.id === Number(eventId))
            : null;

        const eventData = {
            name: document.getElementById('event-name').value.trim(),
            date: document.getElementById('event-date').value,
            venue: document.getElementById('event-venue').value.trim(),
            participants: Number(
                document.getElementById('event-participants').value
            ),
            status: existingEvent &&
            ['ongoing', 'completed'].includes(existingEvent.status)
                ? existingEvent.status
                : document.getElementById('event-status').value,
            description: document.getElementById('event-description').value.trim()
        };

        if (eventId) {
            // Update existing event
            const existingEvent = eventsState.eventsData.find(
                item => item.id === Number(eventId)
            );

            if (!existingEvent) return;

            Object.assign(existingEvent, eventData);

        } else {
            // Create new event
            eventsState.eventsData.push({
                id: eventsState.nextEventId++,
                ...eventData
            });
        }

        // Refresh statistics and directory
        updateEventStats();
        applyEventFilters(renderEvents);

        closeEventModal();

    });

    // Close modal when clicking outside its content
    document.getElementById('add-event-modal')?.addEventListener('click', event => {
        if (event.target.id === 'add-event-modal') {
            closeEventModal();
        }
    });
}
