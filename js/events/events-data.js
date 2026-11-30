
// Shared Events page data and state

export const eventsState = {

    // Sample events data
    // Frontend demonstration data — API integration comes later.
    eventsData: [
        {
            id: 1,
            name: 'CareerFair Africa 2026',
            date: '2026-12-10',
            venue: 'Kampala Serena Hotel',
            participants: 500,
            status: 'published',
            description: 'A regional career fair connecting students, graduates and employers through networking, recruitment and career development activities.'
        },
        {
            id: 2,
            name: 'Technology and Innovation Summit',
            date: '2026-11-25',
            venue: 'Innovation Village, Kampala',
            participants: 300,
            status: 'ongoing',
            description: 'An event bringing together technology professionals, innovators, startups and students to explore emerging technologies and innovation.'
        },
        {
            id: 3,
            name: 'Youth Employment Expo',
            date: '2026-10-15',
            venue: 'Makerere University',
            participants: 250,
            status: 'completed',
            description: 'An employment expo connecting young professionals with employers and providing career guidance opportunities.'
        },
        {
            id: 4,
            name: 'East Africa Graduate Recruitment Fair',
            date: '2027-01-20',
            venue: 'Kigali Convention Centre',
            participants: 400,
            status: 'draft',
            description: 'A graduate recruitment event bringing together universities, employers and recent graduates from across East Africa.'
        },
        {
            id: 5,
            name: 'Women in Technology Conference',
            date: '2026-12-18',
            venue: 'Speke Resort Munyonyo',
            participants: 200,
            status: 'cancelled',
            description: 'A conference focused on opportunities, leadership and professional development for women in technology.'
        },
        {
            id: 6,
            name: 'University Career Networking Day',
            date: '2026-12-05',
            venue: 'University of Nairobi',
            participants: 350,
            status: 'published',
            description: 'A networking event connecting university students with recruiters, industry professionals and potential employers.'
        }
    ],

    // Directory filter state
    activeSearchTerm: '',
    activeStatus: 'all',
    activeDateFilter: 'all',

    // Pagination state
    currentPage: 1,
    eventsPerPage: 5,
    filteredEvents: [],

    // Bulk selection state
    selectedEventIds: new Set(),

    // Event management state
    nextEventId: 7

};
