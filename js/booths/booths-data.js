// Shared Booths page data and state

export const boothsState = {

    // Sample booths data
    // Frontend demonstration data — API integration comes later.
    boothsData: [
        {
            id: 1,
            boothNumber: 'A-001',
            eventId: 1,
            location: 'Hall A, Row 1',
            size: 'Large',
            exhibitor: 'Tech Solutions Africa',
            status: 'allocated',
            description: 'Premium exhibition booth for technology products and services.'
        },
        {
            id: 2,
            boothNumber: 'A-002',
            eventId: 1,
            location: 'Hall A, Row 1',
            size: 'Medium',
            exhibitor: '',
            status: 'available',
            description: 'Standard exhibition booth.'
        },
        {
            id: 3,
            boothNumber: 'B-001',
            eventId: 1,
            location: 'Hall B, Row 1',
            size: 'Premium',
            exhibitor: 'Future Careers Uganda',
            status: 'allocated',
            description: 'Premium booth for career and recruitment services.'
        },
        {
            id: 4,
            boothNumber: 'T-001',
            eventId: 2,
            location: 'Main Hall, Row 1',
            size: 'Large',
            exhibitor: '',
            status: 'available',
            description: 'Large booth for technology demonstrations.'
        },
        {
            id: 5,
            boothNumber: 'T-002',
            eventId: 2,
            location: 'Main Hall, Row 2',
            size: 'Medium',
            exhibitor: 'Innovation Hub',
            status: 'allocated',
            description: 'Booth for innovation and startup demonstrations.'
        },
        {
            id: 6,
            boothNumber: 'C-001',
            eventId: 4,
            location: 'Exhibition Hall, Row 1',
            size: 'Small',
            exhibitor: '',
            status: 'unavailable',
            description: 'Temporarily unavailable for maintenance.'
        }
    ],

    // Directory filter state
    activeSearchTerm: '',
    activeStatus: 'all',

    // Pagination state
    currentPage: 1,
    boothsPerPage: 5,
    filteredBooths: [],

    // Bulk selection state
    selectedBoothIds: new Set(),

    // Booth management state
    nextBoothId: 7

};