import { eventsState } from './events-data.js';

// Update the selection toolbar and checkbox states
export function updateEventSelectionUI() {
    const toolbar = document.getElementById('events-bulk-toolbar');
    const selectedCount = document.getElementById('selected-event-count');
    const selectAllCheckbox = document.getElementById('select-all-events');

    const selectedCountValue = eventsState.selectedEventIds.size;

    if (selectedCount) {
        selectedCount.textContent = selectedCountValue;
    }

    if (toolbar) {
        toolbar.classList.toggle('hidden', selectedCountValue === 0);
        toolbar.classList.toggle('flex', selectedCountValue > 0);
    }

    // Update the select-all checkbox for the current page
    if (selectAllCheckbox) {
        const visibleCheckboxes = [
            ...document.querySelectorAll('[data-select-event-id]')
        ];

        const checkedCount = visibleCheckboxes.filter(
            checkbox => checkbox.checked
        ).length;

        selectAllCheckbox.checked =
            visibleCheckboxes.length > 0 &&
            checkedCount === visibleCheckboxes.length;

        selectAllCheckbox.indeterminate =
            checkedCount > 0 &&
            checkedCount < visibleCheckboxes.length;
    }
}

// Initialize event selection functionality
export function initializeEventSelection(renderEvents) {
    const tableBody = document.getElementById('events-table-body');
    const selectAllCheckbox = document.getElementById('select-all-events');
    const clearButton = document.getElementById('clear-event-selection');

    // Handle individual event selection
    tableBody?.addEventListener('change', event => {
        const checkbox = event.target.closest('[data-select-event-id]');

        if (!checkbox) return;

        const eventId = Number(checkbox.dataset.selectEventId);

        if (checkbox.checked) {
            eventsState.selectedEventIds.add(eventId);
        } else {
            eventsState.selectedEventIds.delete(eventId);
        }

        updateEventSelectionUI();
    });

    // Select or deselect all events on the current page
    selectAllCheckbox?.addEventListener('change', () => {
        const checkboxes = document.querySelectorAll(
            '[data-select-event-id]'
        );

        checkboxes.forEach(checkbox => {
            const eventId = Number(checkbox.dataset.selectEventId);

            if (selectAllCheckbox.checked) {
                eventsState.selectedEventIds.add(eventId);
                checkbox.checked = true;
            } else {
                eventsState.selectedEventIds.delete(eventId);
                checkbox.checked = false;
            }
        });

        updateEventSelectionUI();
    });

    // Clear all selections
    clearButton?.addEventListener('click', () => {
        eventsState.selectedEventIds.clear();

        renderEvents(eventsState.filteredEvents);
        updateEventSelectionUI();
    });

    updateEventSelectionUI();
}