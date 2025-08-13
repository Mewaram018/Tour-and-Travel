import React, { useState, useEffect } from 'react';
import BookingModal from '../sections/BookingModal'; // Add this import

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false); // Add this state
  
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      title: 'Discover Kashmir Paradise',
      subtitle: 'Experience the beauty of Dal Lake and snow-capped mountains'
    },
    {
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      title: 'Rajasthan Royal Heritage',
      subtitle: 'Explore magnificent palaces and desert landscapes'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Add this function to handle booking modal
  const handleExplorePackages = () => {
    setIsBookingModalOpen(true);
  };

  const heroStyles = {
    heroSection: {
      position: 'relative',
      height: '100vh',
      overflow: 'hidden'
    },
    heroSlider: {
      position: 'relative',
      width: '100%',
      height: '100%'
    },
    heroSlide: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: 0,
      transition: 'opacity 1s ease-in-out'
    },
    heroSlideActive: {
      opacity: 1
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0,0,0,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    heroContent: {
      textAlign: 'center',
      color: 'white',
      maxWidth: '800px',
      padding: '0 2rem'
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: '700',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
    },
    heroSubtitle: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
      opacity: 0.9
    },
    heroButtons: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    btnPrimary: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '25px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
    },
    btnSecondary: {
      background: 'transparent',
      color: 'white',
      border: '2px solid white',
      padding: '13px 28px',
      borderRadius: '25px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    }
  };

  return (
    <>
      <section style={heroStyles.heroSection}>
        <div style={heroStyles.heroSlider}>
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              style={{
                ...heroStyles.heroSlide,
                backgroundImage: `url(${slide.image})`,
                ...(index === currentSlide ? heroStyles.heroSlideActive : {})
              }}
            >
              <div style={heroStyles.heroOverlay}>
                <div style={heroStyles.heroContent}>
                  <h1 style={heroStyles.heroTitle}>{slide.title}</h1>
                  <p style={heroStyles.heroSubtitle}>{slide.subtitle}</p>
                  <div style={heroStyles.heroButtons}>
                    {/* Updated button with onClick handler */}
                    <button 
                      style={heroStyles.btnPrimary}
                      onClick={handleExplorePackages}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                      }}
                    >
                      Book Now
                    </button>
                    {/* <button style={heroStyles.btnSecondary}>Watch Video</button> */}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add the BookingModal component */}
      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        packageData={{
          name: 'Explore Our Packages',
          category: 'General Inquiry',
          description: 'Discover amazing destinations and create unforgettable memories with our travel packages.'
        }}
      />
    </>
  );
};

export default HeroSection;
