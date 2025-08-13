export const destinations = [
  {
    id: 1,
    name: 'Kashmir',
    category: 'India',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    price: '₹15,999',
    duration: '5 Days / 4 Nights',
    highlights: ['Dal Lake', 'Gulmarg', 'Pahalgam', 'Sonmarg'],
    description: 'Experience the paradise on earth with stunning valleys and pristine lakes.',
    inclusions: ['3* Hotels', 'All Meals', 'Private Transport', 'Local Guide'],
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar', activities: ['Dal Lake Shikara Ride', 'Mughal Gardens'] },
      { day: 2, title: 'Gulmarg Excursion', activities: ['Gondola Ride', 'Snow Activities'] },
      { day: 3, title: 'Pahalgam Sightseeing', activities: ['Betaab Valley', 'Aru Valley'] },
      { day: 4, title: 'Sonmarg Day Trip', activities: ['Thajiwas Glacier', 'Pony Ride'] },
      { day: 5, title: 'Departure', activities: ['Shopping', 'Airport Transfer'] }
    ]
  },
  {
    id: 2,
    name: 'Rajasthan',
    category: 'India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2',
    price: '₹22,999',
    duration: '7 Days / 6 Nights',
    highlights: ['Jaipur', 'Udaipur', 'Jodhpur', 'Desert Safari'],
    description: 'Explore the royal heritage and magnificent palaces of Rajasthan.',
    inclusions: ['4* Heritage Hotels', 'All Meals', 'AC Transport', 'Cultural Shows']
  },
  // Add more destinations...
];
