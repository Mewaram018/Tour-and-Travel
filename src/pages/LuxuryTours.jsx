import React, { useState } from 'react';
import BookingModal from '../components/sections/BookingModal';

const LuxuryTours = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});

  const luxuryStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fff9e6 0%, #fff3cd 100%)'
    },
    header: {
      textAlign: 'center',
      padding: '100px 20px',
      background: 'linear-gradient(135deg, #d4a574 0%, #b8860b 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    },
    headerPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        radial-gradient(circle at 25% 25%, rgba(255,215,0,0.1) 0%, transparent 50%),
        radial-gradient(circle at 75% 75%, rgba(255,215,0,0.05) 0%, transparent 50%)
      `
    },
    title: {
      fontSize: '4rem',
      fontWeight: '900',
      marginBottom: '1rem',
      textShadow: '3px 3px 6px rgba(0,0,0,0.3)',
      position: 'relative',
      zIndex: 2
    },
    subtitle: {
      fontSize: '1.4rem',
      opacity: 0.95,
      maxWidth: '800px',
      margin: '0 auto',
      lineHeight: '1.7',
      position: 'relative',
      zIndex: 2
    },
    content: {
      maxWidth: '1500px',
      margin: '0 auto',
      padding: '5rem 20px'
    },
    luxuryIntro: {
      background: 'linear-gradient(135deg, #ffffff, #fefefe)',
      borderRadius: '30px',
      padding: '5rem',
      boxShadow: '0 30px 80px rgba(0,0,0,0.1)',
      marginBottom: '5rem',
      textAlign: 'center',
      border: '1px solid rgba(212, 165, 116, 0.2)'
    },
    introTitle: {
      fontSize: '3.2rem',
      fontWeight: '800',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, #d4a574 0%, #b8860b 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    introText: {
      fontSize: '1.3rem',
      color: '#555',
      lineHeight: '1.9',
      marginBottom: '3rem',
      maxWidth: '900px',
      margin: '0 auto'
    },
    luxuryFeatures: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      marginTop: '3rem'
    },
    luxuryFeature: {
      background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1), rgba(184, 134, 11, 0.05))',
      padding: '2rem',
      borderRadius: '20px',
      textAlign: 'center',
      border: '2px solid rgba(212, 165, 116, 0.2)',
      transition: 'all 0.4s ease'
    },
    featureIcon: {
      fontSize: '3.5rem',
      marginBottom: '1.5rem',
      display: 'block'
    },
    featureTitle: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '1rem'
    },
    featureDesc: {
      color: '#666',
      lineHeight: '1.6'
    },
    toursGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
      gap: '4rem'
    },
    tourCard: {
      background: 'linear-gradient(135deg, #ffffff, #fefefe)',
      borderRadius: '25px',
      overflow: 'hidden',
      boxShadow: '0 25px 60px rgba(0,0,0,0.1)',
      transition: 'all 0.5s ease',
      border: '2px solid rgba(212, 165, 116, 0.1)',
      position: 'relative'
    },
    luxuryBadge: {
      position: 'absolute',
      top: '2rem',
      right: '2rem',
      background: 'linear-gradient(135deg, #ffd700, #ffed4e)',
      color: '#333',
      padding: '0.8rem 1.5rem',
      borderRadius: '25px',
      fontSize: '0.9rem',
      fontWeight: '800',
      zIndex: 3,
      boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)'
    },
    tourImageContainer: {
      position: 'relative',
      overflow: 'hidden'
    },
    tourImage: {
      width: '100%',
      height: '350px',
      objectFit: 'cover',
      transition: 'transform 0.5s ease'
    },
    imageOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
      color: 'white',
      padding: '3rem 2rem 2rem',
      zIndex: 2
    },
    overlayTitle: {
      fontSize: '2.2rem',
      fontWeight: '800',
      marginBottom: '0.5rem'
    },
    overlayCategory: {
      fontSize: '1rem',
      opacity: 0.9
    },
    tourContent: {
      padding: '3rem'
    },
    priceSection: {
      textAlign: 'center',
      marginBottom: '2.5rem',
      padding: '2rem',
      background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1), rgba(184, 134, 11, 0.05))',
      borderRadius: '20px'
    },
    tourPrice: {
      fontSize: '3rem',
      fontWeight: '900',
      color: '#d4a574',
      marginBottom: '0.5rem'
    },
    priceNote: {
      fontSize: '1rem',
      color: '#666',
      marginBottom: '1rem'
    },
    originalPrice: {
      fontSize: '1.2rem',
      color: '#999',
      textDecoration: 'line-through'
    },
    tourDescription: {
      fontSize: '1.1rem',
      color: '#555',
      lineHeight: '1.8',
      marginBottom: '2.5rem'
    },
    luxuryInclusions: {
      background: 'rgba(212, 165, 116, 0.05)',
      padding: '2.5rem',
      borderRadius: '20px',
      marginBottom: '2.5rem'
    },
    inclusionsTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '2rem',
      textAlign: 'center'
    },
    inclusionsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem'
    },
    inclusionItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
    },
    inclusionIcon: {
      fontSize: '1.5rem',
      color: '#d4a574'
    },
    inclusionText: {
      color: '#555',
      fontWeight: '500'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #d4a574 0%, #b8860b 100%)',
      color: 'white',
      border: 'none',
      padding: '18px 40px',
      borderRadius: '35px',
      fontSize: '1.2rem',
      fontWeight: '800',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.4s ease',
      boxShadow: '0 10px 30px rgba(212, 165, 116, 0.3)',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }
  };

  const luxuryFeatures = [
    {
      icon: '👑',
      title: 'Royal Treatment',
      description: 'Experience five-star luxury at every step of your journey'
    },
    {
      icon: '🏰',
      title: 'Palace Hotels',
      description: 'Stay in converted palaces and heritage luxury properties'
    },
    {
      icon: '🥂',
      title: 'Fine Dining',
      description: 'Gourmet meals at award-winning restaurants'
    },
    {
      icon: '🚁',
      title: 'Exclusive Access',
      description: 'Private tours and VIP experiences not available to regular tourists'
    },
    {
      icon: '💎',
      title: 'Personal Butler',
      description: 'Dedicated personal service throughout your journey'
    },
    {
      icon: '🎭',
      title: 'Cultural Immersion',
      description: 'Private performances and cultural experiences'
    }
  ];

  const luxuryTours = [
    {
      id: 1,
      name: 'Ultimate Rajasthan Royalty',
      category: 'Palace & Heritage',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹1,25,999',
      originalPrice: '₹1,50,000',
      priceNote: 'per couple for 7 days',
      badge: 'ULTRA LUXURY',
      description: 'Live like maharajas in authentic palace hotels, enjoy private cultural performances, royal dining experiences, and helicopter transfers between cities.',
      inclusions: [
        'Palace hotel suites',
        'Helicopter transfers',
        'Private butler service',
        'Royal dining experiences',
        'Vintage car tours',
        'Private cultural shows',
        'Spa treatments',
        'Shopping with expert'
      ]
    },
    {
      id: 2,
      name: 'Luxury Kashmir Paradise',
      category: 'Nature & Luxury',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹89,999',
      originalPrice: '₹1,10,000',
      priceNote: 'per couple for 5 days',
      badge: 'PREMIUM',
      description: 'Stay in luxury houseboats and 5-star resorts, enjoy private shikara rides, helicopter sightseeing, and exclusive access to pristine locations.',
      inclusions: [
        'Luxury houseboat suite',
        '5-star resort stays',
        'Helicopter sightseeing',
        'Private shikara rides',
        'Gourmet meals',
        'Spa and wellness',
        'Photography guide',
        'Adventure activities'
      ]
    },
    {
      id: 3,
      name: 'Golden Triangle Luxury',
      category: 'Cultural Heritage',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹75,999',
      originalPrice: '₹95,000',
      priceNote: 'per couple for 6 days',
      badge: 'BESTSELLER',
      description: 'Experience India\'s most iconic destinations with luxury accommodations, private guides, and exclusive experiences including sunrise Taj Mahal visit.',
      inclusions: [
        'Luxury hotel suites',
        'Private luxury car',
        'Expert historian guide',
        'Sunrise Taj Mahal tour',
        'Fine dining experiences',
        'Cultural workshops',
        'Shopping tours',
        'Spa sessions'
      ]
    }
  ];

  const handleBookNow = (tourData) => {
    setSelectedPackage(tourData);
    setIsBookingModalOpen(true);
  };

  return (
    <div style={luxuryStyles.container}>
      {/* Header */}
      <header style={luxuryStyles.header}>
        <div style={luxuryStyles.headerPattern}></div>
        <h1 style={luxuryStyles.title}>Luxury Tours</h1>
        <p style={luxuryStyles.subtitle}>
          Indulge in the finest travel experiences with our ultra-luxury tours. 
          From palace hotels to private jets, every detail crafted for the discerning traveler.
        </p>
      </header>

      <div style={luxuryStyles.content}>
        {/* Luxury Introduction */}
        <div style={luxuryStyles.luxuryIntro}>
          <h2 style={luxuryStyles.introTitle}>The Art of Luxury Travel</h2>
          <p style={luxuryStyles.introText}>
            Our luxury tours redefine travel experiences with unparalleled comfort, exclusive access, 
            and personalized service. Every moment is designed to exceed your expectations, 
            creating memories that last a lifetime in the lap of absolute luxury.
          </p>
          
          <div style={luxuryStyles.luxuryFeatures}>
            {luxuryFeatures.map((feature, index) => (
              <div 
                key={index} 
                style={luxuryStyles.luxuryFeature}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-8px) scale(1.02)';
                  e.target.style.boxShadow = '0 20px 50px rgba(212, 165, 116, 0.2)';
                  e.target.style.borderColor = 'rgba(212, 165, 116, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.borderColor = 'rgba(212, 165, 116, 0.2)';
                }}
              >
                <span style={luxuryStyles.featureIcon}>{feature.icon}</span>
                <h3 style={luxuryStyles.featureTitle}>{feature.title}</h3>
                <p style={luxuryStyles.featureDesc}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Luxury Tours Grid */}
        <div style={luxuryStyles.toursGrid}>
          {luxuryTours.map(tour => (
            <div 
              key={tour.id} 
              style={luxuryStyles.tourCard}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-15px)';
                e.target.style.boxShadow = '0 35px 70px rgba(0,0,0,0.15)';
                const img = e.target.querySelector('img');
                if (img) img.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 25px 60px rgba(0,0,0,0.1)';
                const img = e.target.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
              }}
            >
              <div style={luxuryStyles.luxuryBadge}>{tour.badge}</div>
              
              <div style={luxuryStyles.tourImageContainer}>
                <img src={tour.image} alt={tour.name} style={luxuryStyles.tourImage} />
                <div style={luxuryStyles.imageOverlay}>
                  <h3 style={luxuryStyles.overlayTitle}>{tour.name}</h3>
                  <p style={luxuryStyles.overlayCategory}>{tour.category}</p>
                </div>
              </div>

              <div style={luxuryStyles.tourContent}>
                <div style={luxuryStyles.priceSection}>
                  <div style={luxuryStyles.tourPrice}>{tour.price}</div>
                  <div style={luxuryStyles.priceNote}>{tour.priceNote}</div>
                  {tour.originalPrice && (
                    <div style={luxuryStyles.originalPrice}>{tour.originalPrice}</div>
                  )}
                </div>

                <p style={luxuryStyles.tourDescription}>{tour.description}</p>

                <div style={luxuryStyles.luxuryInclusions}>
                  <h4 style={luxuryStyles.inclusionsTitle}>Luxury Inclusions</h4>
                  <div style={luxuryStyles.inclusionsGrid}>
                    {tour.inclusions.map((inclusion, index) => (
                      <div key={index} style={luxuryStyles.inclusionItem}>
                        <span style={luxuryStyles.inclusionIcon}>✨</span>
                        <span style={luxuryStyles.inclusionText}>{inclusion}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  style={luxuryStyles.bookBtn}
                  onClick={() => handleBookNow(tour)}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 15px 40px rgba(212, 165, 116, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 10px 30px rgba(212, 165, 116, 0.3)';
                  }}
                >
                  Book Luxury Experience
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        packageData={selectedPackage}
      />
    </div>
  );
};

export default LuxuryTours;
