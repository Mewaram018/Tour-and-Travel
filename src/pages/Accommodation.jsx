import React from 'react';

const Accommodation = () => {
  const accommodationStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: '#f8f9fa'
    },
    header: {
      textAlign: 'center',
      padding: '60px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    title: {
      fontSize: '3rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    subtitle: {
      fontSize: '1.2rem',
      opacity: 0.9
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '4rem 20px'
    },
    accommodationGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem'
    },
    accommodationCard: {
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease'
    },
    accommodationImage: {
      width: '100%',
      height: '250px',
      objectFit: 'cover'
    },
    accommodationContent: {
      padding: '1.5rem'
    },
    accommodationName: {
      fontSize: '1.4rem',
      fontWeight: '600',
      marginBottom: '0.5rem',
      color: '#333'
    },
    accommodationLocation: {
      color: '#667eea',
      marginBottom: '0.5rem',
      fontWeight: '500'
    },
    accommodationRating: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    stars: {
      color: '#ffd700'
    },
    accommodationDesc: {
      color: '#666',
      lineHeight: '1.6',
      marginBottom: '1rem'
    },
    amenities: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    amenity: {
      background: 'rgba(102, 126, 234, 0.1)',
      color: '#667eea',
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '500'
    },
    priceSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    price: {
      fontSize: '1.3rem',
      fontWeight: '700',
      color: '#333'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '20px',
      fontWeight: '600',
      cursor: 'pointer'
    }
  };

  const accommodations = [
    {
      id: 1,
      name: 'The Grand Palace Hotel',
      location: 'Jaipur, Rajasthan',
      rating: 4.8,
      price: '₹8,500',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Luxury heritage hotel with traditional Rajasthani architecture and modern amenities.',
      amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym']
    },
    {
      id: 2,
      name: 'Houseboat Deluxe',
      location: 'Alleppey, Kerala',
      rating: 4.7,
      price: '₹6,200',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Traditional Kerala houseboat experience with backwater views and local cuisine.',
      amenities: ['AC', 'All Meals', 'Boat Ride', 'Chef', 'Fishing']
    },
    {
      id: 3,
      name: 'Mountain View Resort',
      location: 'Srinagar, Kashmir',
      rating: 4.9,
      price: '₹7,800',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Scenic resort overlooking Dal Lake with snow-capped mountain views.',
      amenities: ['Lake View', 'Heater', 'Garden', 'Shikara', 'Bonfire']
    },
    {
      id: 4,
      name: 'Beach Paradise Resort',
      location: 'Goa',
      rating: 4.6,
      price: '₹5,500',
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Beachfront resort with water sports and vibrant nightlife nearby.',
      amenities: ['Beach Access', 'Pool', 'Water Sports', 'Bar', 'WiFi']
    }
  ];

  return (
    <div style={accommodationStyles.container}>
      <header style={accommodationStyles.header}>
        <h1 style={accommodationStyles.title}>Hotels & Accommodation</h1>
        <p style={accommodationStyles.subtitle}>Comfortable stays at the best locations</p>
      </header>

      <div style={accommodationStyles.content}>
        <div style={accommodationStyles.accommodationGrid}>
          {accommodations.map(accommodation => (
            <div 
              key={accommodation.id} 
              style={accommodationStyles.accommodationCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img 
                src={accommodation.image} 
                alt={accommodation.name} 
                style={accommodationStyles.accommodationImage} 
              />
              <div style={accommodationStyles.accommodationContent}>
                <h3 style={accommodationStyles.accommodationName}>{accommodation.name}</h3>
                <div style={accommodationStyles.accommodationLocation}>{accommodation.location}</div>
                <div style={accommodationStyles.accommodationRating}>
                  <span style={accommodationStyles.stars}>⭐⭐⭐⭐⭐</span>
                  <span>{accommodation.rating}</span>
                </div>
                <p style={accommodationStyles.accommodationDesc}>{accommodation.description}</p>
                <div style={accommodationStyles.amenities}>
                  {accommodation.amenities.map((amenity, index) => (
                    <span key={index} style={accommodationStyles.amenity}>{amenity}</span>
                  ))}
                </div>
                <div style={accommodationStyles.priceSection}>
                  <span style={accommodationStyles.price}>{accommodation.price}/night</span>
                  <button style={accommodationStyles.bookBtn}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Accommodation;
