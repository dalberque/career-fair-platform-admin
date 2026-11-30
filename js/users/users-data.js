// Shared Users page data and state

export const usersState = {
    // Sample users data
    // Frontend demonstration data — API integration comes later.
    usersData: [
        {
            id: 1,
            name: 'Sarah Namusoke',
            email: 'sarah.namusoke@example.com',
            institution: 'Makerere University',
            category: 'students',
            hub: 'kampala',
            joined: '12 Nov 2026',
            account_status: 'active',
            verification_status: 'verified'
        },
        {
            id: 2,
            name: 'David Mwangi',
            email: 'david.mwangi@example.com',
            institution: 'University of Nairobi',
            category: 'students',
            hub: 'nairobi',
            joined: '10 Nov 2026',
            account_status: 'active',
            verification_status: 'pending'
        },
        {
            id: 3,
            name: 'Amina Hassan',
            email: 'amina.hassan@example.com',
            institution: 'Kigali Innovation Hub',
            category: 'liaisons',
            hub: 'kigali',
            joined: '08 Nov 2026',
            account_status: 'active',
            verification_status: 'verified'
        },
        {
            id: 4,
            name: 'Tech Solutions Ltd',
            email: 'info@techsolutions.example',
            institution: 'Tech Solutions Ltd',
            category: 'employers',
            hub: 'kampala',
            joined: '06 Nov 2026',
            account_status: 'active',
            verification_status: 'verified'
        },
        {
            id: 5,
            name: 'Grace Atieno',
            email: 'grace.atieno@example.com',
            institution: 'Kenyatta University',
            category: 'students',
            hub: 'nairobi',
            joined: '04 Nov 2026',
            account_status: 'active',
            verification_status: 'rejected'
        },
        {
            id: 6,
            name: 'Rwanda Careers Ltd',
            email: 'careers@example.com',
            institution: 'Rwanda Careers Ltd',
            category: 'employers',
            hub: 'kigali',
            joined: '02 Nov 2026',
            account_status: 'active',
            verification_status: 'pending'
        }
    ],

    // Directory filter state
    activeCategory: 'all',
    activeSearchTerm: '',
    activeStatus: 'all',
    activeHub: 'all',

    // Pagination state
    currentPage: 1,
    usersPerPage: 10,
    filteredUsers: [],

    // User selection state
    selectedUserIds: new Set()
};
