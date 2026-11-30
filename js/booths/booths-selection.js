import { boothsState } from './booths-data.js';

// Update the selection toolbar and checkbox states
export function updateBoothSelectionUI() {

    const toolbar = document.getElementById('booths-bulk-toolbar');
    const selectedCount = document.getElementById('selected-booth-count');
    const selectAllCheckbox = document.getElementById('select-all-booths');

    const selectedCountValue = boothsState.selectedBoothIds.size;

    if (selectedCount) {
        selectedCount.textContent = selectedCountValue;
    }

    if (toolbar) {
        toolbar.classList.toggle('hidden', selectedCountValue === 0);
        toolbar.classList.toggle('flex', selectedCountValue > 0);
    }

    // Update select-all checkbox for the current page
    if (selectAllCheckbox) {

        const visibleCheckboxes = [
            ...document.querySelectorAll('[data-select-booth-id]')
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

// Initialize Booth selection functionality
export function initializeBoothSelection(renderBooths) {

    const tableBody = document.getElementById('booths-table-body');
    const selectAllCheckbox = document.getElementById('select-all-booths');
    const clearButton = document.getElementById('clear-booth-selection');

    // Handle individual booth selection
    tableBody?.addEventListener('change', event => {

        const checkbox = event.target.closest('[data-select-booth-id]');

        if (!checkbox) return;

        const boothId = Number(checkbox.dataset.selectBoothId);

        if (checkbox.checked) {
            boothsState.selectedBoothIds.add(boothId);
        } else {
            boothsState.selectedBoothIds.delete(boothId);
        }

        updateBoothSelectionUI();
    });

    // Select or deselect all booths on the current page
    selectAllCheckbox?.addEventListener('change', () => {

        const checkboxes = document.querySelectorAll(
            '[data-select-booth-id]'
        );

        checkboxes.forEach(checkbox => {

            const boothId = Number(checkbox.dataset.selectBoothId);

            if (selectAllCheckbox.checked) {
                boothsState.selectedBoothIds.add(boothId);
                checkbox.checked = true;
            } else {
                boothsState.selectedBoothIds.delete(boothId);
                checkbox.checked = false;
            }
        });

        updateBoothSelectionUI();
    });

    // Clear all selections
    clearButton?.addEventListener('click', () => {

        boothsState.selectedBoothIds.clear();

        renderBooths(boothsState.filteredBooths);
        updateBoothSelectionUI();
    });

    updateBoothSelectionUI();
}