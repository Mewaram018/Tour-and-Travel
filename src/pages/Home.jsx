import React, { useState, useEffect } from 'react';
import HeroSection from '../components/sections/HeroSection';
import BookingModal from '../components/sections/BookingModal'; // Add this import

const Home = () => {
  // Add these state variables
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});

  const [featuredPackages] = useState([
    {
      id: 1,
      name: 'Kashmir Paradise',
      category: 'India',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹15,999',
      duration: '5 Days / 4 Nights',
      rating: 4.8,
      highlights: ['Dal Lake', 'Gulmarg', 'Pahalgam']
    },
    {
      id: 2,
      name: 'Royal Rajasthan',
      category: 'India',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹22,999',
      duration: '7 Days / 6 Nights',
      rating: 4.9,
      highlights: ['Jaipur', 'Udaipur', 'Jodhpur']
    },
    {
      id: 3,
      name: 'Tropical Goa',
      category: 'India',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹12,999',
      duration: '4 Days / 3 Nights',
      rating: 4.7,
      highlights: ['Beaches', 'Water Sports', 'Nightlife']
    }
  ]);

  // Add this function to handle booking
  const handleBookNow = (packageData) => {
    setSelectedPackage(packageData);
    setIsBookingModalOpen(true);
  };

  const [testimonials] = useState([
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'Amazing experience! The Kashmir trip was perfectly organized.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b29c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      comment: 'Excellent service and beautiful accommodations in Rajasthan.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ]);

  // ... (keep all existing styles)
  const homeStyles = {
    // ... (keep all existing styles - they're the same as before)
    container: {
      paddingTop: '120px'
    },
    section: {
      padding: '80px 0',
      position: 'relative'
    },
    sectionTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '3rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    packageGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    packageCard: {
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer'
    },
    packageCardHover: {
      transform: 'translateY(-10px)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
    },
    packageImage: {
      width: '100%',
      height: '250px',
      objectFit: 'cover'
    },
    packageContent: {
      padding: '1.5rem'
    },
    packageName: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '0.5rem',
      color: '#333'
    },
    packagePrice: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#667eea',
      marginBottom: '0.5rem'
    },
    packageDuration: {
      color: '#666',
      marginBottom: '1rem'
    },
    packageHighlights: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    highlight: {
      background: 'rgba(102, 126, 234, 0.1)',
      color: '#667eea',
      padding: '0.3rem 0.8rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '500'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    stars: {
      color: '#ffd700'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '25px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      transition: 'transform 0.3s ease'
    },
    whyChooseUs: {
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)',
      padding: '80px 0'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    featureCard: {
      textAlign: 'center',
      padding: '2rem',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s ease'
    },
    featureIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      display: 'block'
    },
    featureTitle: {
      fontSize: '1.3rem',
      fontWeight: '600',
      marginBottom: '0.8rem',
      color: '#333'
    },
    featureDesc: {
      color: '#666',
      lineHeight: '1.6'
    },
    testimonialsSection: {
      padding: '80px 0',
      background: '#fff'
    },
    testimonialsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '0 20px'
    },
    testimonialCard: {
      background: 'white',
      padding: '2rem',
      borderRadius: '15px',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      position: 'relative'
    },
    testimonialQuote: {
      fontSize: '1.1rem',
      lineHeight: '1.7',
      color: '#555',
      marginBottom: '1.5rem',
      fontStyle: 'italic'
    },
    testimonialAuthor: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    authorImage: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    authorInfo: {
      flex: 1
    },
    authorName: {
      fontWeight: '600',
      color: '#333',
      marginBottom: '0.2rem'
    },
    authorLocation: {
      color: '#666',
      fontSize: '0.9rem'
    },
    ctaSection: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '80px 0',
      textAlign: 'center'
    },
    ctaTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    ctaSubtitle: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
      opacity: 0.9
    },
    ctaButtons: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    ctaBtn: {
      background: 'white',
      color: '#667eea',
      padding: '15px 30px',
      borderRadius: '25px',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'transform 0.3s ease',
      display: 'inline-block'
    },
    ctaBtnSecondary: {
      background: 'transparent',
      color: 'white',
      border: '2px solid white',
      padding: '13px 28px',
      borderRadius: '25px',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    }
  };

  const features = [
    {
      icon: '🚌',
      title: 'Private Transportation',
      description: 'Comfortable AC buses and luxury vehicles for all tours'
    },
    {
      icon: '🏨',
      title: 'Premium Hotels',
      description: '3-5 star accommodations with modern amenities'
    },
    {
      icon: '🍽️',
      title: 'All Meals Included',
      description: 'Breakfast, lunch, and dinner with local cuisine'
    },
    {
      icon: '🗺️',
      title: 'Expert Guides',
      description: 'Knowledgeable local guides for authentic experiences'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock customer support during travel'
    },
    {
      icon: '💯',
      title: 'Best Prices',
      description: 'Competitive pricing with early bird discounts'
    }
  ];

  return (
    <div style={homeStyles.container}>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Packages */}
      <section style={homeStyles.section}>
        <h2 style={homeStyles.sectionTitle}>Featured Tour Packages</h2>
        <div style={homeStyles.packageGrid}>
          {featuredPackages.map((pkg) => (
            <div 
              key={pkg.id} 
              style={homeStyles.packageCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
              }}
            >
              <img src={pkg.image} alt={pkg.name} style={homeStyles.packageImage} />
              <div style={homeStyles.packageContent}>
                <h3 style={homeStyles.packageName}>{pkg.name}</h3>
                <div style={homeStyles.packagePrice}>{pkg.price}</div>
                <div style={homeStyles.packageDuration}>{pkg.duration}</div>
                <div style={homeStyles.rating}>
                  <span style={homeStyles.stars}>⭐⭐⭐⭐⭐</span>
                  <span>{pkg.rating}</span>
                </div>
                <div style={homeStyles.packageHighlights}>
                  {pkg.highlights.map((highlight, index) => (
                    <span key={index} style={homeStyles.highlight}>{highlight}</span>
                  ))}
                </div>
                {/* Updated Book Now button */}
                <button 
                  style={homeStyles.bookBtn}
                  onClick={() => handleBookNow(pkg)}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={homeStyles.whyChooseUs}>
        <h2 style={homeStyles.sectionTitle}>Why Choose TravelWise?</h2>
        <div style={homeStyles.featuresGrid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={homeStyles.featureCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span style={homeStyles.featureIcon}>{feature.icon}</span>
              <h3 style={homeStyles.featureTitle}>{feature.title}</h3>
              <p style={homeStyles.featureDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={homeStyles.testimonialsSection}>
        <h2 style={homeStyles.sectionTitle}>What Our Travelers Say</h2>
        <div style={homeStyles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} style={homeStyles.testimonialCard}>
              <p style={homeStyles.testimonialQuote}>"{testimonial.comment}"</p>
              <div style={homeStyles.testimonialAuthor}>
                <img src={testimonial.image} alt={testimonial.name} style={homeStyles.authorImage} />
                <div style={homeStyles.authorInfo}>
                  <div style={homeStyles.authorName}>{testimonial.name}</div>
                  <div style={homeStyles.authorLocation}>{testimonial.location}</div>
                </div>
                <div style={homeStyles.stars}>⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={homeStyles.ctaSection}>
        <h2 style={homeStyles.ctaTitle}>Ready for Your Next Adventure?</h2>
        <p style={homeStyles.ctaSubtitle}>Let us create unforgettable memories for you</p>
        <div style={homeStyles.ctaButtons}>
          <button 
            style={homeStyles.ctaBtn}
            onClick={() => handleBookNow({})}
          >
            Book Your Trip
          </button>
          <a href="/contact" style={homeStyles.ctaBtnSecondary}>Get Free Quote</a>
        </div>
      </section>

      {/* Add the BookingModal component */}
      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        packageData={selectedPackage}
      />
    </div>
  );
};

export default Home;
