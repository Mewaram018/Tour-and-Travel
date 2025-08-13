import React, { useState } from 'react';
import BookingModal from '../components/sections/BookingModal';

const PrivateTours = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});

  const privateToursStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef7ff 0%, #f3e8ff 100%)'
    },
    header: {
      textAlign: 'center',
      padding: '80px 20px',
      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: 'white',
      position: 'relative'
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: '800',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    },
    subtitle: {
      fontSize: '1.3rem',
      opacity: 0.95,
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: '1.6'
    },
    content: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '4rem 20px'
    },
    heroSection: {
      background: 'white',
      borderRadius: '25px',
      padding: '4rem',
      boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
      marginBottom: '4rem',
      textAlign: 'center'
    },
    heroTitle: {
      fontSize: '2.8rem',
      fontWeight: '700',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    heroDescription: {
      fontSize: '1.2rem',
      color: '#666',
      lineHeight: '1.8',
      marginBottom: '3rem',
      maxWidth: '800px',
      margin: '0 auto 3rem'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '2rem',
      marginBottom: '3rem'
    },
    featureItem: {
      textAlign: 'center',
      padding: '1.5rem',
      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(124, 58, 237, 0.05))',
      borderRadius: '15px',
      border: '1px solid rgba(139, 92, 246, 0.1)'
    },
    featureIcon: {
      fontSize: '2.5rem',
      marginBottom: '1rem',
      display: 'block'
    },
    featureTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333'
    },
    packagesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
      gap: '3rem',
      marginBottom: '4rem'
    },
    packageCard: {
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
      transition: 'all 0.4s ease',
      position: 'relative'
    },
    packageBadge: {
      position: 'absolute',
      top: '1.5rem',
      right: '1.5rem',
      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '600',
      zIndex: 2
    },
    packageImage: {
      width: '100%',
      height: '300px',
      objectFit: 'cover'
    },
    packageContent: {
      padding: '2.5rem'
    },
    packageHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '2rem'
    },
    packageName: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '0.5rem'
    },
    packageCategory: {
      background: 'rgba(139, 92, 246, 0.1)',
      color: '#8b5cf6',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.85rem',
      fontWeight: '600'
    },
    packagePrice: {
      fontSize: '2.5rem',
      fontWeight: '800',
      color: '#8b5cf6',
      textAlign: 'right'
    },
    packagePriceNote: {
      fontSize: '0.8rem',
      color: '#999',
      textAlign: 'right'
    },
    customizationOptions: {
      background: 'rgba(139, 92, 246, 0.05)',
      padding: '2rem',
      borderRadius: '15px',
      marginBottom: '2rem'
    },
    customizationTitle: {
      fontSize: '1.3rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '1rem'
    },
    customizationList: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem'
    },
    customizationItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      color: '#666'
    },
    packageDescription: {
      color: '#666',
      lineHeight: '1.7',
      marginBottom: '2rem'
    },
    inclusionsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '2rem',
      marginBottom: '2rem'
    },
    inclusionsColumn: {
      background: 'rgba(139, 92, 246, 0.05)',
      padding: '1.5rem',
      borderRadius: '12px'
    },
    inclusionsTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '1rem'
    },
    inclusionsList: {
      listStyle: 'none',
      padding: 0
    },
    inclusionItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      marginBottom: '0.8rem',
      color: '#666'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '30px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 25px rgba(139, 92, 246, 0.3)'
    }
  };

  const heroFeatures = [
    { icon: '🎯', title: 'Personalized Itinerary' },
    { icon: '🚗', title: 'Private Transport' },
    { icon: '🏨', title: 'Choice of Hotels' },
    { icon: '👨‍🏫', title: 'Dedicated Guide' },
    { icon: '⏰', title: 'Flexible Timing' },
    { icon: '💎', title: 'Premium Service' }
  ];

  const privateTours = [
    {
      id: 1,
      name: 'Luxury Golden Triangle',
      category: 'Cultural Heritage',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹45,999',
      priceNote: 'for 2 people',
      badge: 'PREMIUM',
      description: 'Experience India\'s most iconic destinations with luxury accommodations, private guide, and flexible itinerary tailored to your preferences.',
      customizations: [
        'Choose your departure date',
        'Select hotel category',
        'Customize daily activities',
        'Add extra destinations',
        'Modify duration',
        'Special dietary requests'
      ],
      inclusions: [
        '5-star luxury hotels',
        'Private AC car with driver',
        'Professional tour guide',
        'All entrance fees',
        'Daily breakfast',
        'Airport transfers'
      ],
      exclusions: [
        'International flights',
        'Lunch and dinner',
        'Personal expenses',
        'Travel insurance',
        'Tips and gratuities',
        'Extra activities'
      ]
    },
    {
      id: 2,
      name: 'Private Kashmir Escape',
      category: 'Nature & Adventure',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹38,999',
      priceNote: 'for 2 people',
      badge: 'POPULAR',
      description: 'Discover the pristine beauty of Kashmir with private houseboat stays, personalized sightseeing, and exclusive experiences.',
      customizations: [
        'Houseboat or hotel stay',
        'Adventure activities level',
        'Photography tours',
        'Local cultural experiences',
        'Shopping tours',
        'Spiritual visits'
      ],
      inclusions: [
        'Deluxe houseboat/hotel',
        'Private shikara rides',
        'All meals included',
        'Local guide services',
        'Sightseeing tours',
        'Internal transfers'
      ],
      exclusions: [
        'Airfare to Srinagar',
        'Adventure sports fees',
        'Shopping expenses',
        'Extra excursions',
        'Medical expenses',
        'Personal items'
      ]
    },
    {
      id: 3,
      name: 'Exclusive Rajasthan Royalty',
      category: 'Royal Heritage',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹52,999',
      priceNote: 'for 2 people',
      badge: 'LUXURY',
      description: 'Live like royalty in heritage palaces, enjoy private cultural performances, and explore Rajasthan\'s magnificent forts and cities.',
      customizations: [
        'Palace hotel selection',
        'Private cultural shows',
        'Camel safari options',
        'Shopping experiences',
        'Photography sessions',
        'Cooking classes'
      ],
      inclusions: [
        'Heritage palace hotels',
        'Private vintage car',
        'Royal dining experiences',
        'Cultural performances',
        'Desert camping',
        'Photography guide'
      ],
      exclusions: [
        'International flights',
        'Alcoholic beverages',
        'Spa treatments',
        'Shopping purchases',
        'Extra activities',
        'Travel insurance'
      ]
    }
  ];

  const handleBookNow = (tourData) => {
    setSelectedPackage(tourData);
    setIsBookingModalOpen(true);
  };

  return (
    <div style={privateToursStyles.container}>
      {/* Header */}
      <header style={privateToursStyles.header}>
        <h1 style={privateToursStyles.title}>Private Tours</h1>
        <p style={privateToursStyles.subtitle}>
          Experience the ultimate in personalized travel with our exclusive private tours. 
          Tailored itineraries, luxury accommodations, and dedicated service just for you.
        </p>
      </header>

      <div style={privateToursStyles.content}>
        {/* Hero Section */}
        <div style={privateToursStyles.heroSection}>
          <h2 style={privateToursStyles.heroTitle}>Why Choose Private Tours?</h2>
          <p style={privateToursStyles.heroDescription}>
            Our private tours offer the ultimate flexibility and luxury, allowing you to travel at your own pace 
            with personalized attention from our expert guides. Every detail is customized to your preferences.
          </p>
          
          <div style={privateToursStyles.featuresGrid}>
            {heroFeatures.map((feature, index) => (
              <div key={index} style={privateToursStyles.featureItem}>
                <span style={privateToursStyles.featureIcon}>{feature.icon}</span>
                <h4 style={privateToursStyles.featureTitle}>{feature.title}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* Private Tours Grid */}
        <div style={privateToursStyles.packagesGrid}>
          {privateTours.map(tour => (
            <div 
              key={tour.id} 
              style={privateToursStyles.packageCard}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-10px)';
                e.target.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)';
              }}
            >
              <div style={privateToursStyles.packageBadge}>{tour.badge}</div>
              <img src={tour.image} alt={tour.name} style={privateToursStyles.packageImage} />
              
              <div style={privateToursStyles.packageContent}>
                <div style={privateToursStyles.packageHeader}>
                  <div>
                    <h3 style={privateToursStyles.packageName}>{tour.name}</h3>
                    <span style={privateToursStyles.packageCategory}>{tour.category}</span>
                  </div>
                  <div>
                    <div style={privateToursStyles.packagePrice}>{tour.price}</div>
                    <div style={privateToursStyles.packagePriceNote}>{tour.priceNote}</div>
                  </div>
                </div>

                <p style={privateToursStyles.packageDescription}>{tour.description}</p>

                <div style={privateToursStyles.customizationOptions}>
                  <h4 style={privateToursStyles.customizationTitle}>Customization Options:</h4>
                  <div style={privateToursStyles.customizationList}>
                    {tour.customizations.map((option, index) => (
                      <div key={index} style={privateToursStyles.customizationItem}>
                        <span style={{color: '#8b5cf6'}}>✓</span>
                        <span>{option}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={privateToursStyles.inclusionsGrid}>
                  <div style={privateToursStyles.inclusionsColumn}>
                    <h4 style={privateToursStyles.inclusionsTitle}>Inclusions</h4>
                    <ul style={privateToursStyles.inclusionsList}>
                      {tour.inclusions.map((item, index) => (
                        <li key={index} style={privateToursStyles.inclusionItem}>
                          <span style={{color: '#10b981'}}>✅</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={privateToursStyles.inclusionsColumn}>
                    <h4 style={privateToursStyles.inclusionsTitle}>Exclusions</h4>
                    <ul style={privateToursStyles.inclusionsList}>
                      {tour.exclusions.map((item, index) => (
                        <li key={index} style={privateToursStyles.inclusionItem}>
                          <span style={{color: '#ef4444'}}>❌</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button 
                  style={privateToursStyles.bookBtn}
                  onClick={() => handleBookNow(tour)}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 12px 30px rgba(139, 92, 246, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
                  }}
                >
                  Customize This Private Tour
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

export default PrivateTours;
