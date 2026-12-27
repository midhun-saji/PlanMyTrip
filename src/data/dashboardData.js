export const customerProfile = {
  name: 'Guest Traveller',
  email: 'guest@travelease.com',
  phone: '+91 00000 00000',
  city: 'Kerala, India',
  memberSince: 'December 2026',
  initials: 'GT',
  stats: [
    { label: 'Total Bookings', value: '00', note: '0 Completed · 0 Upcoming' },
    { label: 'Upcoming Trips', value: '00', note: 'Plan your next escape' },
    { label: 'Destinations Visited', value: '00', note: 'Across Kerala regions' },
    { label: 'Reviews Shared', value: '00', note: 'Verified feedback' },
  ],
};

export const customerBookings = [];

export const customerFeedbackList = [
  {
    id: 'FB-101',
    packageTitle: 'Fort Kochi Spice Guilds & Kathakali Heritage Trail',
    agencyName: 'Malabar Heritage Voyages',
    date: '16 Oct 2026',
    rating: 5,
    comment:
      'Extraordinary colonial courtyard stay and an unforgettable backstage visit with the Kathakali performers.',
    agencyReply: 'Thank you Aarav! It was a privilege hosting you in Fort Kochi.',
  },
  {
    id: 'FB-094',
    packageTitle: 'Varkala Laterite Cliff & Ocean Ayurveda Escape',
    agencyName: 'Travancore Luxury Escapes',
    date: '25 Aug 2026',
    rating: 5,
    comment:
      'The cliffside view at dusk and the physician-led Abhyanga sessions exceeded every expectation.',
    agencyReply: 'We are delighted you left feeling rejuvenated. See you on the Travancore coast soon!',
  },
];

export const agencyProfile = {
  name: 'Malabar Heritage Voyages',
  location: 'Fort Kochi, Ernakulam',
  licenseId: 'KRL-TOUR-2012-084',
  email: 'concierge@malabarheritage.in',
  stats: [
    { label: 'Active Packages', value: '16', trend: '+2 this quarter' },
    { label: 'Total Bookings', value: '148', trend: '+18% vs last month' },
    { label: 'Estimated Revenue', value: '₹48.6L', trend: 'Q4 FY26' },
    { label: 'Guest Rating', value: '4.9 ★', trend: '342 verified reviews' },
  ],
};

export const agencyBookingsData = [];

export const agencyFeedbackData = [
  {
    id: 'AFB-1',
    guest: 'Marcus Vance',
    packageTitle: 'Fort Kochi Spice Guilds & Kathakali Heritage Trail',
    rating: 5,
    date: '09 Dec 2026',
    comment:
      'Seeing the Kathakali artists prepare backstage before the oil lamps were lit was extraordinary.',
    status: 'Published',
  },
  {
    id: 'AFB-2',
    guest: 'Ananya & Vikram Nair',
    packageTitle: 'Munnar Cloudscape & Planter’s Bungalow Retreat',
    rating: 5,
    date: '22 Nov 2026',
    comment:
      'Every transfer and plantation visit ran like clockwork. Our driver Ramesh was wonderfully attentive.',
    status: 'Published',
  },
  {
    id: 'AFB-3',
    guest: 'Dr. Arvind Krishnan',
    packageTitle: 'Alleppey & Kumarakom Backwater Duet',
    rating: 5,
    date: '19 Oct 2026',
    comment:
      'Seamless handoff between the houseboat crew and the Kumarakom resort.',
    status: 'Awaiting Reply',
  },
];

export const adminStats = [
  { label: 'Registered Customers', value: '2,840', change: '+12.4% MoM' },
  { label: 'Verified Agencies', value: '24', change: '3 Pending Review' },
  { label: 'Curated Packages', value: '96', change: 'Across 8 Destinations' },
  { label: 'Platform Bookings', value: '1,412', change: '₹4.2 Cr Volume' },
];

export const adminMonthlyBookingsChart = [
  { month: 'Jul', bookings: 138, revenue: 42 },
  { month: 'Aug', bookings: 164, revenue: 51 },
  { month: 'Sep', bookings: 192, revenue: 59 },
  { month: 'Oct', bookings: 245, revenue: 78 },
  { month: 'Nov', bookings: 318, revenue: 96 },
  { month: 'Dec', bookings: 355, revenue: 108 },
];

export const adminDestinationDistribution = [
  { name: 'Alleppey', share: 28, color: '#087F95' },
  { name: 'Munnar', share: 26, color: '#073B5C' },
  { name: 'Wayanad', share: 15, color: '#55C6CE' },
  { name: 'Kochi & Kumarakom', share: 17, color: '#D9AD69' },
  { name: 'Varkala & Kovalam', share: 14, color: '#073B62' },
];

export const adminCustomers = [];

export const adminFeedbackModeration = [
  {
    id: 'MOD-01',
    customer: 'Ananya & Vikram Nair',
    packageTitle: 'Munnar Cloudscape & Planter’s Bungalow Retreat',
    agencyName: 'Malabar Heritage Voyages',
    rating: 5,
    date: '22 Nov 2026',
    excerpt: 'Waking up to clouds drifting across our bungalow veranda was unforgettable.',
    status: 'Featured',
  },
  {
    id: 'MOD-02',
    customer: 'Jonathan & Maya Sterling',
    packageTitle: 'Grand Kerala: Munnar, Thekkady & Alleppey Signature',
    agencyName: 'Western Ghats Trails & Retreats',
    rating: 5,
    date: '10 Dec 2026',
    excerpt: 'Everything you dream about Kerala in six flawlessly paced days.',
    status: 'Approved',
  },
  {
    id: 'MOD-03',
    customer: 'Claire Bennett',
    packageTitle: 'Varkala Laterite Cliff & Ocean Ayurveda Escape',
    agencyName: 'Travancore Luxury Escapes',
    rating: 5,
    date: '04 Dec 2026',
    excerpt: 'Watching the Arabian Sea from the cliff edge while sipping fresh ginger tea.',
    status: 'Approved',
  },
  {
    id: 'MOD-04',
    customer: 'Suresh & Kavita Iyer',
    packageTitle: 'Thekkady Periyar Wildlife & Spice Trail',
    agencyName: 'Spice Coast Signature Tours',
    rating: 4,
    date: '14 Nov 2026',
    excerpt: 'Wonderful wildlife sightings; morning check-in took slightly longer than expected.',
    status: 'Pending Review',
  },
];
