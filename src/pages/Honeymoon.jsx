import React, { useState } from 'react';
import BookingModal from '../components/sections/BookingModal';

const Honeymoon = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});

  const honeymoonStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef7f7 0%, #ffeef0 100%)'
    },
    header: {
      textAlign: 'center',
      padding: '100px 20px',
      background: 'linear-gradient(135deg, #ff6b9d 0%, #f06292 100%)',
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
        radial-gradient(circle at 20% 20%, rgba(255,182,193,0.2) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(255,105,180,0.1) 0%, transparent 50%),
        radial-gradient(circle at 40% 60%, rgba(255,20,147,0.05) 0%, transparent 50%)
      `,
      animation: 'romantic-float 20s ease-in-out infinite'
    },
    title: {
      fontSize: '4rem',
      fontWeight: '800',
      marginBottom: '1rem',
      textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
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
    heartsDecoration: {
      position: 'absolute',
      top: '50%',
      left: '10%',
      fontSize: '3rem',
      opacity: 0.3,
      animation: 'float-hearts 6s ease-in-out infinite',
      zIndex: 1
    },
    content: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '5rem 20px'
    },
    romanticIntro: {
      background: 'linear-gradient(135deg, #ffffff, #fef9f9)',
      borderRadius: '30px',
      padding: '4rem',
      boxShadow: '0 20px 60px rgba(255,107,157,0.1)',
      marginBottom: '4rem',
      textAlign: 'center',
      border: '2px solid rgba(255,107,157,0.1)'
    },
    introTitle: {
      fontSize: '3rem',
      fontWeight: '700',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, #ff6b9d 0%, #f06292 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    introText: {
      fontSize: '1.2rem',
      color: '#666',
      lineHeight: '1.8',
      marginBottom: '3rem',
      maxWidth: '800px',
      margin: '0 auto'
    },
    romanticFeatures: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '2rem',
      marginTop: '3rem'
    },
    romanticFeature: {
      background: 'linear-gradient(135deg, rgba(255,107,157,0.05), rgba(240,98,146,0.03))',
      padding: '2.5rem',
      borderRadius: '20px',
      textAlign: 'center',
      border: '1px solid rgba(255,107,157,0.15)',
      transition: 'all 0.4s ease',
      position: 'relative',
      overflow: 'hidden'
    },
    featureIcon: {
      fontSize: '4rem',
      marginBottom: '1.5rem',
      display: 'block'
    },
    featureTitle: {
      fontSize: '1.4rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '1rem'
    },
    featureDesc: {
      color: '#666',
      lineHeight: '1.6'
    },
    packagesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
      gap: '3rem'
    },
    packageCard: {
      background: 'linear-gradient(135deg, #ffffff, #fef9f9)',
      borderRadius: '25px',
      overflow: 'hidden',
      boxShadow: '0 20px 50px rgba(255,107,157,0.1)',
      transition: 'all 0.5s ease',
      border: '2px solid rgba(255,107,157,0.1)',
      position: 'relative'
    },
    romanticBadge: {
      position: 'absolute',
      top: '2rem',
      right: '2rem',
      background: 'linear-gradient(135deg, #ff6b9d, #f06292)',
      color: 'white',
      padding: '0.8rem 1.5rem',
      borderRadius: '25px',
      fontSize: '0.9rem',
      fontWeight: '700',
      zIndex: 3,
      boxShadow: '0 4px 15px rgba(255,107,157,0.3)'
    },
    packageImage: {
      width: '100%',
      height: '320px',
      objectFit: 'cover',
      transition: 'transform 0.5s ease'
    },
    packageContent: {
      padding: '3rem'
    },
    packageHeader: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    packageName: {
      fontSize: '2.2rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '1rem'
    },
    packageCategory: {
      background: 'rgba(255,107,157,0.1)',
      color: '#ff6b9d',
      padding: '0.5rem 1.5rem',
      borderRadius: '25px',
      fontSize: '0.9rem',
      fontWeight: '600',
      display: 'inline-block'
    },
    priceSection: {
      textAlign: 'center',
      background: 'linear-gradient(135deg, rgba(255,107,157,0.05), rgba(240,98,146,0.03))',
      padding: '2rem',
      borderRadius: '20px',
      marginBottom: '2rem'
    },
    packagePrice: {
      fontSize: '2.8rem',
      fontWeight: '800',
      color: '#ff6b9d',
      marginBottom: '0.5rem'
    },
    priceNote: {
      fontSize: '1rem',
      color: '#666'
    },
    packageDescription: {
      fontSize: '1.1rem',
      color: '#555',
      lineHeight: '1.8',
      marginBottom: '2rem',
      textAlign: 'center'
    },
    romanticInclusions: {
      background: 'rgba(255,107,157,0.05)',
      padding: '2.5rem',
      borderRadius: '20px',
      marginBottom: '2rem'
    },
    inclusionsTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '1.5rem',
      textAlign: 'center'
    },
    inclusionsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1rem'
    },
    inclusionItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      background: 'white',
      borderRadius: '15px',
      boxShadow: '0 4px 15px rgba(255,107,157,0.05)'
    },
    inclusionIcon: {
      fontSize: '1.5rem'
    },
    inclusionText: {
      color: '#555',
      fontWeight: '500'
    },
    specialOffers: {
      background: 'linear-gradient(135deg, #ff6b9d, #f06292)',
      color: 'white',
      padding: '2rem',
      borderRadius: '20px',
      marginBottom: '2rem',
      textAlign: 'center'
    },
    offerTitle: {
      fontSize: '1.4rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    offerText: {
      opacity: 0.95,
      marginBottom: '1rem'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #ff6b9d 0%, #f06292 100%)',
      color: 'white',
      border: 'none',
      padding: '18px 35px',
      borderRadius: '35px',
      fontSize: '1.2rem',
      fontWeight: '700',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.4s ease',
      boxShadow: '0 10px 30px rgba(255,107,157,0.3)',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }
  };

  const romanticFeatures = [
    {
      icon: '💕',
      title: 'Romantic Experiences',
      description: 'Candlelit dinners, sunset cruises, and private romantic moments'
    },
    {
      icon: '🌹',
      title: 'Luxury Accommodations',
      description: 'Premium suites, honeymoon villas, and romantic getaways'
    },
    {
      icon: '💒',
      title: 'Wedding Photography',
      description: 'Professional couple photoshoots at stunning locations'
    },
    {
      icon: '🥂',
      title: 'Couple Experiences',
      description: 'Spa treatments, wine tasting, and exclusive couple activities'
    },
    {
      icon: '🏖️',
      title: 'Private Beaches',
      description: 'Secluded beaches and private cabanas for intimate moments'
    },
    {
      icon: '✨',
      title: 'Special Surprises',
      description: 'Room decorations, surprise gifts, and memorable celebrations'
    }
  ];

  const honeymoonPackages = [
    {
      id: 1,
      name: 'Maldives Romantic Paradise',
      category: 'Beach Honeymoon',
      image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹1,45,999',
      priceNote: 'for couple - 5 days',
      badge: 'MOST ROMANTIC',
      description: 'Experience the ultimate romantic getaway in overwater villas with crystal clear lagoons, private beaches, and world-class luxury amenities.',
      inclusions: [
        'Overwater villa suite',
        'All meals & drinks',
        'Couple spa treatments',
        'Sunset cruise',
        'Private beach dinner',
        'Photography session',
        'Airport transfers',
        'Water sports'
      ],
      specialOffers: [
        'Free room upgrade',
        'Champagne on arrival',
        'Late checkout',
        'Honeymoon cake'
      ]
    },
    {
      id: 2,
      name: 'Kashmir Romantic Escape',
      category: 'Mountain Honeymoon',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹58,999',
      priceNote: 'for couple - 6 days',
      badge: 'POPULAR CHOICE',
      description: 'Fall in love amidst snow-capped mountains, pristine lakes, and romantic houseboat stays in the heaven on earth - Kashmir.',
      inclusions: [
        'Luxury houseboat stay',
        'Shikara rides',
        'All meals included',
        'Romantic candle dinner',
        'Gulmarg cable car',
        'Pahalgam sightseeing',
        'Couple photoshoot',
        'Airport transfers'
      ],
      specialOffers: [
        'Rose petal decoration',
        'Welcome drinks',
        'Complimentary shawl',
        'Local handicrafts'
      ]
    },
    {
      id: 3,
      name: 'Goa Beach Romance',
      category: 'Beach Honeymoon',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹42,999',
      priceNote: 'for couple - 5 days',
      badge: 'BEACH SPECIAL',
      description: 'Enjoy romantic sunsets, beach walks, and vibrant nightlife in this tropical paradise perfect for newlyweds.',
      inclusions: [
        'Beach resort stay',
        'Daily breakfast',
        'Sunset cruise',
        'Beach candlelit dinner',
        'Couple massage',
        'Water sports',
        'City tour',
        'Airport transfers'
      ],
      specialOffers: [
        'Beach cabana setup',
        'Welcome cocktails',
        'Photo album',
        'Souvenir gifts'
      ]
    },
    {
      id: 4,
      name: 'Rajasthan Royal Romance',
      category: 'Heritage Honeymoon',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '₹78,999',
      priceNote: 'for couple - 7 days',
      badge: 'ROYAL EXPERIENCE',
      description: 'Live like royalty in heritage palaces, enjoy royal treatments, and create magical memories in the land of kings.',
      inclusions: [
        'Palace hotel stays',
        'Royal dining',
        'Vintage car rides',
        'Cultural performances',
        'Couple spa',
        'Desert camping',
        'Camel safari',
        'All transfers'
      ],
      specialOffers: [
        'Royal welcome ceremony',
        'Traditional attire',
        'Palace tour',
        'Cultural show'
      ]
    }
  ];

  const handleBookNow = (packageData) => {
    setSelectedPackage(packageData);
    setIsBookingModalOpen(true);
  };

  return (
    <div style={honeymoonStyles.container}>
      {/* Header */}
      <header style={honeymoonStyles.header}>
        <div style={honeymoonStyles.headerPattern}></div>
        <div style={honeymoonStyles.heartsDecoration}>💕</div>
        <div style={{...honeymoonStyles.heartsDecoration, left: '85%', animationDelay: '2s'}}>💖</div>
        <h1 style={honeymoonStyles.title}>Honeymoon Packages</h1>
        <p style={honeymoonStyles.subtitle}>
          Begin your journey of love with our carefully crafted romantic getaways. 
          Create unforgettable memories in the most beautiful destinations around the world.
        </p>
      </header>

      <div style={honeymoonStyles.content}>
        {/* Romantic Introduction */}
        <div style={honeymoonStyles.romanticIntro}>
          <h2 style={honeymoonStyles.introTitle}>Love is in the Air</h2>
          <p style={honeymoonStyles.introText}>
            Your honeymoon is the beginning of your beautiful journey together. Let us create magical moments 
            that you'll cherish forever with our romantic packages designed especially for couples in love.
          </p>
          
          <div style={honeymoonStyles.romanticFeatures}>
            {romanticFeatures.map((feature, index) => (
              <div 
                key={index} 
                style={honeymoonStyles.romanticFeature}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-8px) scale(1.02)';
                  e.target.style.boxShadow = '0 15px 40px rgba(255,107,157,0.15)';
                  e.target.style.borderColor = 'rgba(255,107,157,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.borderColor = 'rgba(255,107,157,0.15)';
                }}
              >
                <span style={honeymoonStyles.featureIcon}>{feature.icon}</span>
                <h3 style={honeymoonStyles.featureTitle}>{feature.title}</h3>
                <p style={honeymoonStyles.featureDesc}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Honeymoon Packages Grid */}
        <div style={honeymoonStyles.packagesGrid}>
          {honeymoonPackages.map(pkg => (
            <div 
              key={pkg.id} 
              style={honeymoonStyles.packageCard}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-12px)';
                e.target.style.boxShadow = '0 30px 60px rgba(255,107,157,0.15)';
                const img = e.target.querySelector('img');
                if (img) img.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 20px 50px rgba(255,107,157,0.1)';
                const img = e.target.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
              }}
            >
              <div style={honeymoonStyles.romanticBadge}>{pkg.badge}</div>
              <img src={pkg.image} alt={pkg.name} style={honeymoonStyles.packageImage} />
              
              <div style={honeymoonStyles.packageContent}>
                <div style={honeymoonStyles.packageHeader}>
                  <h3 style={honeymoonStyles.packageName}>{pkg.name}</h3>
                  <span style={honeymoonStyles.packageCategory}>{pkg.category}</span>
                </div>

                <div style={honeymoonStyles.priceSection}>
                  <div style={honeymoonStyles.packagePrice}>{pkg.price}</div>
                  <div style={honeymoonStyles.priceNote}>{pkg.priceNote}</div>
                </div>

                <p style={honeymoonStyles.packageDescription}>{pkg.description}</p>

                <div style={honeymoonStyles.romanticInclusions}>
                  <h4 style={honeymoonStyles.inclusionsTitle}>Romantic Inclusions</h4>
                  <div style={honeymoonStyles.inclusionsGrid}>
                    {pkg.inclusions.map((inclusion, index) => (
                      <div key={index} style={honeymoonStyles.inclusionItem}>
                        <span style={honeymoonStyles.inclusionIcon}>💖</span>
                        <span style={honeymoonStyles.inclusionText}>{inclusion}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={honeymoonStyles.specialOffers}>
                  <h4 style={honeymoonStyles.offerTitle}>🎁 Special Honeymoon Offers</h4>
                  <div style={honeymoonStyles.offerText}>
                    {pkg.specialOffers.join(' • ')}
                  </div>
                </div>

                <button 
                  style={honeymoonStyles.bookBtn}
                  onClick={() => handleBookNow(pkg)}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 15px 40px rgba(255,107,157,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 10px 30px rgba(255,107,157,0.3)';
                  }}
                >
                  Book Romantic Getaway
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

      <style jsx>{`
        @keyframes romantic-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(2deg); }
          66% { transform: translateY(-8px) rotate(-1deg); }
        }
        
        @keyframes float-hearts {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default Honeymoon;
