import React, { useState } from 'react';
import BookingModal from '../components/sections/BookingModal';

const TourPackages = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});

  const packageStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)'
    },
    header: {
      textAlign: 'center',
      padding: '60px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    },
    headerOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.1)',
      zIndex: 1
    },
    headerContent: {
      position: 'relative',
      zIndex: 2
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: '700',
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
    filterSection: {
      background: 'white',
      padding: '2.5rem',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      marginBottom: '3rem'
    },
    filterTitle: {
      fontSize: '1.5rem',
      fontWeight: '600',
      textAlign: 'center',
      marginBottom: '1.5rem',
      color: '#333'
    },
    filters: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1rem',
      flexWrap: 'wrap'
    },
    filterBtn: {
      padding: '12px 24px',
      border: '2px solid #e1e5e9',
      borderRadius: '30px',
      background: 'white',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      minWidth: '120px'
    },
    filterBtnActive: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderColor: '#667eea',
      color: 'white',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
    },
    packageGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
      gap: '2.5rem'
    },
    packageCard: {
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      transition: 'all 0.4s ease',
      cursor: 'pointer',
      position: 'relative'
    },
    packageCardHover: {
      transform: 'translateY(-8px)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.15)'
    },
    packageImageContainer: {
      position: 'relative',
      overflow: 'hidden'
    },
    packageImage: {
      width: '100%',
      height: '280px',
      objectFit: 'cover',
      transition: 'transform 0.4s ease'
    },
    packageImageHover: {
      transform: 'scale(1.05)'
    },
    packageBadge: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '600',
      boxShadow: '0 4px 15px rgba(238, 90, 82, 0.3)'
    },
    packageRating: {
      position: 'absolute',
      bottom: '1rem',
      left: '1rem',
      background: 'rgba(0,0,0,0.7)',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.9rem',
      fontWeight: '600'
    },
    packageContent: {
      padding: '2rem'
    },
    packageHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '1rem'
    },
    packageName: {
      fontSize: '1.6rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '0.5rem',
      lineHeight: '1.3'
    },
    packageCategory: {
      background: 'rgba(102, 126, 234, 0.1)',
      color: '#667eea',
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '600',
      display: 'inline-block'
    },
    packagePriceSection: {
      textAlign: 'right'
    },
    packagePrice: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#667eea',
      marginBottom: '0.2rem'
    },
    packageOriginalPrice: {
      fontSize: '1rem',
      color: '#999',
      textDecoration: 'line-through'
    },
    packageDuration: {
      color: '#666',
      fontSize: '1rem',
      fontWeight: '500',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    packageDescription: {
      color: '#666',
      lineHeight: '1.7',
      marginBottom: '1.5rem',
      fontSize: '1rem'
    },
    packageFeatures: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.8rem',
      marginBottom: '2rem'
    },
    feature: {
      background: 'rgba(102, 126, 234, 0.1)',
      color: '#667eea',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.85rem',
      fontWeight: '500',
      border: '1px solid rgba(102, 126, 234, 0.2)'
    },
    packageFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: '1.5rem',
      borderTop: '1px solid #f0f0f0'
    },
    packageInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.3rem'
    },
    packageInclusions: {
      fontSize: '0.85rem',
      color: '#28a745',
      fontWeight: '500'
    },
    packageAvailability: {
      fontSize: '0.8rem',
      color: '#ff6b6b',
      fontWeight: '500'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '14px 28px',
      borderRadius: '30px',
      fontWeight: '700',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    },
    bookBtnHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)'
    },
    specialOfferSection: {
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
      color: 'white',
      padding: '3rem 2rem',
      borderRadius: '20px',
      textAlign: 'center',
      margin: '4rem 0',
      position: 'relative',
      overflow: 'hidden'
    },
    specialOfferTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    specialOfferText: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
      opacity: 0.95
    },
    specialOfferBtn: {
      background: 'white',
      color: '#ff6b6b',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '30px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    statsSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '2rem',
      margin: '4rem 0',
      padding: '3rem 2rem',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    },
    stat: {
      textAlign: 'center'
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#667eea',
      marginBottom: '0.5rem'
    },
    statLabel: {
      color: '#666',
      fontWeight: '500'
    },
    loadingSpinner: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '4rem',
      fontSize: '1.2rem',
      color: '#667eea'
    },
    noPackages: {
      textAlign: 'center',
      padding: '4rem',
      color: '#666',
      fontSize: '1.2rem'
    }
  };

  const categories = ['All', 'India', 'International', 'Adventure', 'Luxury', 'Honeymoon', 'Family', 'Group Tours'];

  const packages = [
    {
      id: 1,
      name: 'Kashmir Paradise Tour',
      category: 'India',
      price: '₹15,999',
      originalPrice: '₹19,999',
      duration: '5 Days / 4 Nights',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Dal Lake Shikara', 'Gulmarg Gondola', 'Pahalgam Valley', 'All Meals', 'Private Transport', 'Local Guide'],
      description: 'Experience the breathtaking beauty of Kashmir with pristine lakes, snow-capped mountains, and vibrant gardens.',
      rating: 4.8,
      reviews: 245,
      badge: '20% OFF',
      inclusions: 'Hotels + Meals + Transport',
      availability: 'Limited Seats Available'
    },
    {
      id: 2,
      name: 'Royal Rajasthan Heritage',
      category: 'India',
      price: '₹22,999',
      originalPrice: '₹28,999',
      duration: '7 Days / 6 Nights',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['City Palace Jaipur', 'Lake Palace Udaipur', 'Mehrangarh Fort', 'Heritage Hotels', 'Camel Safari', 'Cultural Shows'],
      description: 'Explore the magnificent palaces, forts, and rich cultural heritage of the royal state of Rajasthan.',
      rating: 4.9,
      reviews: 189,
      badge: 'BESTSELLER',
      inclusions: 'Heritage Hotels + All Meals',
      availability: 'Filling Fast'
    },
    {
      id: 3,
      name: 'Tropical Goa Beaches',
      category: 'India',
      price: '₹12,999',
      originalPrice: '₹16,999',
      duration: '4 Days / 3 Nights',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Beach Resorts', 'Water Sports', 'Spice Plantation', 'Sunset Cruise', 'Portuguese Architecture', 'Nightlife'],
      description: 'Relax on pristine beaches, enjoy water sports, and experience the vibrant culture of Goa.',
      rating: 4.7,
      reviews: 312,
      badge: 'HOT DEAL',
      inclusions: 'Beach Resort + Breakfast',
      availability: '12 Seats Left'
    },
    {
      id: 4,
      name: 'Kerala Backwaters Escape',
      category: 'India',
      price: '₹18,999',
      originalPrice: '₹23,999',
      duration: '6 Days / 5 Nights',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Houseboat Stay', 'Backwater Cruise', 'Spice Gardens', 'Ayurvedic Spa', 'Tea Plantations', 'Traditional Cuisine'],
      description: 'Cruise through serene backwaters, stay in traditional houseboats, and rejuvenate with Ayurvedic treatments.',
      rating: 4.8,
      reviews: 167,
      badge: 'NEW',
      inclusions: 'Houseboat + All Meals',
      availability: 'Available'
    },
    {
      id: 5,
      name: 'Dubai Luxury Experience',
      category: 'International',
      price: '₹45,999',
      originalPrice: '₹55,999',
      duration: '5 Days / 4 Nights',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Burj Khalifa', 'Desert Safari', 'Dubai Mall', 'Marina Cruise', 'Gold Souk', '5-Star Hotels'],
      description: 'Experience the modern marvels of Dubai with luxury accommodations and world-class attractions.',
      rating: 4.9,
      reviews: 134,
      badge: 'LUXURY',
      inclusions: '5-Star Hotels + Breakfast',
      availability: 'Limited Offer'
    },
    {
      id: 6,
      name: 'Thailand Island Hopping',
      category: 'International',
      price: '₹35,999',
      originalPrice: '₹42,999',
      duration: '7 Days / 6 Nights',
      image: 'https://images.unsplash.com/photo-1552301708-623374509765?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Phi Phi Islands', 'James Bond Island', 'Thai Massage', 'Street Food Tours', 'Temple Visits', 'Beach Activities'],
      description: 'Discover exotic islands, pristine beaches, ancient temples, and delicious Thai cuisine.',
      rating: 4.8,
      reviews: 298,
      badge: 'POPULAR',
      inclusions: 'Hotels + Daily Breakfast',
      availability: 'Few Seats Left'
    },
    {
      id: 7,
      name: 'Himalayan Adventure Trek',
      category: 'Adventure',
      price: '₹28,999',
      originalPrice: '₹34,999',
      duration: '8 Days / 7 Nights',
      image: 'https://images.unsplash.com/photo-1464822759844-d150f39bf2c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Everest Base Camp', 'Sherpa Guides', 'Mountain Lodges', 'Trekking Equipment', 'Scenic Flights', 'Cultural Villages'],
      description: 'Challenge yourself with an epic Himalayan trek and witness breathtaking mountain vistas.',
      rating: 4.9,
      reviews: 87,
      badge: 'ADVENTURE',
      inclusions: 'Lodge + All Meals + Guide',
      availability: 'Open for Booking'
    },
    {
      id: 8,
      name: 'Maldives Honeymoon Bliss',
      category: 'Honeymoon',
      price: '₹89,999',
      originalPrice: '₹109,999',
      duration: '5 Days / 4 Nights',
      image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Overwater Villa', 'Private Beach', 'Couples Spa', 'Romantic Dinners', 'Water Sports', 'Sunset Cruise'],
      description: 'Perfect romantic getaway with overwater villas, crystal clear waters, and luxury amenities.',
      rating: 5.0,
      reviews: 156,
      badge: 'HONEYMOON SPECIAL',
      inclusions: 'Luxury Resort + All Inclusive',
      availability: 'Premium Package'
    },
    {
      id: 9,
      name: 'Golden Triangle Classic',
      category: 'India',
      price: '₹19,999',
      originalPrice: '₹24,999',
      duration: '6 Days / 5 Nights',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Taj Mahal', 'Red Fort Delhi', 'Amber Fort Jaipur', 'Heritage Hotels', 'Local Markets', 'Cultural Experiences'],
      description: 'Classic India tour covering Delhi, Agra, and Jaipur with iconic monuments and cultural experiences.',
      rating: 4.7,
      reviews: 423,
      badge: 'CLASSIC',
      inclusions: 'Hotels + Breakfast + Guide',
      availability: 'Daily Departures'
    }
  ];

  const filteredPackages = selectedCategory === 'All' 
    ? packages 
    : packages.filter(pkg => pkg.category === selectedCategory);

  const handleBookNow = (packageData) => {
    setSelectedPackage(packageData);
    setIsBookingModalOpen(true);
  };

  const stats = [
    { number: '50+', label: 'Tour Packages' },
    { number: '5000+', label: 'Happy Travelers' },
    { number: '15+', label: 'Destinations' },
    { number: '4.8★', label: 'Average Rating' }
  ];

  return (
    <div style={packageStyles.container}>
      {/* Header */}
      <header style={packageStyles.header}>
        <div style={packageStyles.headerOverlay}></div>
        <div style={packageStyles.headerContent}>
          <h1 style={packageStyles.title}>Tour Packages</h1>
          <p style={packageStyles.subtitle}>
            Discover amazing destinations with our carefully crafted tour packages. 
            From scenic landscapes to cultural experiences, find your perfect getaway.
          </p>
        </div>
      </header>

      <div style={packageStyles.content}>
        {/* Filter Section */}
        <div style={packageStyles.filterSection}>
          <h3 style={packageStyles.filterTitle}>Choose Your Perfect Package</h3>
          <div style={packageStyles.filters}>
            {categories.map(category => (
              <button
                key={category}
                style={{
                  ...packageStyles.filterBtn,
                  ...(selectedCategory === category ? packageStyles.filterBtnActive : {})
                }}
                onClick={() => setSelectedCategory(category)}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
                  }
                }}
              >
                {category} {category !== 'All' && `(${packages.filter(p => p.category === category).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div style={packageStyles.statsSection}>
          {stats.map((stat, index) => (
            <div key={index} style={packageStyles.stat}>
              <div style={packageStyles.statNumber}>{stat.number}</div>
              <div style={packageStyles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Special Offer Section */}
        <div style={packageStyles.specialOfferSection}>
          <h2 style={packageStyles.specialOfferTitle}>🎉 Special Early Bird Offer!</h2>
          <p style={packageStyles.specialOfferText}>
            Book any package 30 days in advance and get up to 25% discount. 
            Limited time offer - Don't miss out!
          </p>
          <button 
            style={packageStyles.specialOfferBtn}
            onClick={() => handleBookNow({})}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 8px 25px rgba(255,255,255,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Claim Your Discount Now!
          </button>
        </div>

        {/* Package Grid */}
        {filteredPackages.length === 0 ? (
          <div style={packageStyles.noPackages}>
            <h3>No packages found for "{selectedCategory}"</h3>
            <p>Try selecting a different category or check back later for new packages.</p>
          </div>
        ) : (
          <div style={packageStyles.packageGrid}>
            {filteredPackages.map(pkg => (
              <div 
                key={pkg.id} 
                style={packageStyles.packageCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.15)';
                  const img = e.currentTarget.querySelector('img');
                  if (img) img.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  const img = e.currentTarget.querySelector('img');
                  if (img) img.style.transform = 'scale(1)';
                }}
              >
                <div style={packageStyles.packageImageContainer}>
                  <img 
                    src={pkg.image} 
                    alt={pkg.name} 
                    style={packageStyles.packageImage} 
                  />
                  {pkg.badge && (
                    <div style={packageStyles.packageBadge}>
                      {pkg.badge}
                    </div>
                  )}
                  <div style={packageStyles.packageRating}>
                    <span>⭐ {pkg.rating}</span>
                    <span>({pkg.reviews})</span>
                  </div>
                </div>

                <div style={packageStyles.packageContent}>
                  <div style={packageStyles.packageHeader}>
                    <div>
                      <h3 style={packageStyles.packageName}>{pkg.name}</h3>
                      <span style={packageStyles.packageCategory}>{pkg.category}</span>
                    </div>
                    <div style={packageStyles.packagePriceSection}>
                      <div style={packageStyles.packagePrice}>{pkg.price}</div>
                      {pkg.originalPrice && (
                        <div style={packageStyles.packageOriginalPrice}>{pkg.originalPrice}</div>
                      )}
                    </div>
                  </div>

                  <div style={packageStyles.packageDuration}>
                    <span>🕒</span> {pkg.duration}
                  </div>

                  <p style={packageStyles.packageDescription}>
                    {pkg.description}
                  </p>

                  <div style={packageStyles.packageFeatures}>
                    {pkg.features.slice(0, 4).map((feature, index) => (
                      <span key={index} style={packageStyles.feature}>
                        {feature}
                      </span>
                    ))}
                    {pkg.features.length > 4 && (
                      <span style={{...packageStyles.feature, background: '#f8f9fa', color: '#666'}}>
                        +{pkg.features.length - 4} more
                      </span>
                    )}
                  </div>

                  <div style={packageStyles.packageFooter}>
                    <div style={packageStyles.packageInfo}>
                      <div style={packageStyles.packageInclusions}>
                        ✅ {pkg.inclusions}
                      </div>
                      <div style={packageStyles.packageAvailability}>
                        🔥 {pkg.availability}
                      </div>
                    </div>
                    
                    <button 
                      style={packageStyles.bookBtn}
                      onClick={() => handleBookNow(pkg)}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.3)';
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div style={{
          ...packageStyles.specialOfferSection,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          marginTop: '4rem'
        }}>
          <h2 style={packageStyles.specialOfferTitle}>Can't Find What You're Looking For?</h2>
          <p style={packageStyles.specialOfferText}>
            Let us create a customized package just for you! Our travel experts will design 
            the perfect itinerary based on your preferences and budget.
          </p>
          <button 
            style={packageStyles.specialOfferBtn}
            onClick={() => handleBookNow({})}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 8px 25px rgba(255,255,255,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Create Custom Package
          </button>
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

export default TourPackages;
