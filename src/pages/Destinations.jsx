import React from 'react';

const Destinations = () => {
  const destinationStyles = {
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
    destinationGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem'
    },
    destinationCard: {
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease',
      cursor: 'pointer'
    },
    destinationImage: {
      width: '100%',
      height: '250px',
      objectFit: 'cover'
    },
    destinationContent: {
      padding: '1.5rem'
    },
    destinationName: {
      fontSize: '1.4rem',
      fontWeight: '600',
      marginBottom: '0.5rem',
      color: '#333'
    },
    destinationDesc: {
      color: '#666',
      lineHeight: '1.6',
      marginBottom: '1rem'
    },
    destinationPrice: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#667eea'
    }
  };

  const destinations = [
    {
      id: 1,
      name: 'Kashmir',
      description: 'Paradise on earth with stunning valleys, pristine lakes, and snow-capped mountains.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      startingPrice: '₹15,999'
    },
    {
      id: 2,
      name: 'Rajasthan',
      description: 'Royal heritage with magnificent palaces, desert landscapes, and rich culture.',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      startingPrice: '₹18,999'
    },
    {
      id: 3,
      name: 'Goa',
      description: 'Tropical beaches, vibrant nightlife, and Portuguese colonial architecture.',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      startingPrice: '₹12,999'
    },
    {
      id: 4,
      name: 'Kerala',
      description: 'Backwaters, hill stations, spice plantations, and Ayurvedic treatments.',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      startingPrice: '₹16,999'
    },
    {
      id: 5,
      name: 'Dubai',
      description: 'Modern marvels, luxury shopping, desert adventures, and world-class dining.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      startingPrice: '₹35,999'
    },
    {
      id: 6,
      name: 'Thailand',
      description: 'Exotic beaches, ancient temples, vibrant markets, and delicious cuisine.',
      image: 'https://images.unsplash.com/photo-1552301708-623374509765?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      startingPrice: '₹28,999'
    }
  ];

  return (
    <div style={destinationStyles.container}>
      <header style={destinationStyles.header}>
        <h1 style={destinationStyles.title}>Popular Destinations</h1>
        <p style={destinationStyles.subtitle}>Explore breathtaking destinations around the world</p>
      </header>

      <div style={destinationStyles.content}>
        <div style={destinationStyles.destinationGrid}>
          {destinations.map(destination => (
            <div 
              key={destination.id} 
              style={destinationStyles.destinationCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img 
                src={destination.image} 
                alt={destination.name} 
                style={destinationStyles.destinationImage} 
              />
              <div style={destinationStyles.destinationContent}>
                <h3 style={destinationStyles.destinationName}>{destination.name}</h3>
                <p style={destinationStyles.destinationDesc}>{destination.description}</p>
                <div style={destinationStyles.destinationPrice}>
                  Starting from {destination.startingPrice}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
