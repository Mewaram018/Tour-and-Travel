import React, { useState } from 'react';
import BookingModal from '../components/sections/BookingModal';

const GroupTours = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});

  const groupToursStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)'
    },
    header: {
      textAlign: 'center',
      padding: '80px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
        radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)
      `,
      animation: 'float 15s ease-in-out infinite'
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: '800',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
      position: 'relative',
      zIndex: 2
    },
    subtitle: {
      fontSize: '1.3rem',
      opacity: 0.95,
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: '1.6',
      position: 'relative',
      zIndex: 2
    },
    content: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '4rem 20px'
    },
    benefitsSection: {
      background: 'white',
      borderRadius: '20px',
      padding: '3rem',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      marginBottom: '4rem'
    },
    benefitsTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '3rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    benefitsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem'
    },
    benefitCard: {
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))',
      padding: '2rem',
      borderRadius: '15px',
      border: '1px solid rgba(102, 126, 234, 0.1)',
      textAlign: 'center',
      transition: 'all 0.3s ease'
    },
    benefitIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      display: 'block'
    },
    benefitTitle: {
      fontSize: '1.3rem',
      fontWeight: '600',
      marginBottom: '1rem',
      color: '#333'
    },
    benefitDesc: {
      color: '#666',
      lineHeight: '1.6'
    },
    toursGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '3rem',
      marginBottom: '4rem'
    },
    tourCard: {
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
      transition: 'all 0.4s ease'
    },
    tourImage: {
      width: '100%',
      height: '280px',
      objectFit: 'cover'
    },
    tourContent: {
      padding: '2.5rem'
    },
    tourHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '1.5rem'
    },
    tourName: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '0.5rem'
    },
    tourCategory: {
      background: 'rgba(102, 126, 234, 0.1)',
      color: '#667eea',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.85rem',
      fontWeight: '600'
    },
    tourPrice: {
      fontSize: '2.2rem',
      fontWeight: '800',
      color: '#667eea'
    },
    tourPriceNote: {
      fontSize: '0.8rem',
      color: '#999',
      marginTop: '0.2rem'
    },
    tourDetails: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '2rem'
    },
    detailItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      color: '#666',
      fontSize: '0.95rem'
    },
    detailIcon: {
      fontSize: '1.1rem',
      color: '#667eea'
    },
    tourDescription: {
      color: '#666',
      lineHeight: '1.7',
      marginBottom: '2rem'
    },
    tourFeatures: {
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
      fontWeight: '500'
    },
    bookBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '30px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
    },
    faqSection: {
      background: 'white',
      borderRadius: '20px',
      padding: '3rem',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    },
    faqTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '3rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    faqItem: {
      borderBottom: '1px solid #f0f0f0',
      paddingBottom: '1.5rem',
      marginBottom: '1.5rem'
    },
    faqQuestion: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '0.8rem'
    },
    faqAnswer: {
      color: '#666',
      lineHeight: '1.6'
    }
  };

  const benefits = [
    {
      icon: '👥',
      title: 'Make New Friends',
      description: 'Meet like-minded travelers from around the world and create lasting friendships during your journey.'
    },
    {
      icon: '💰',
      title: 'Cost Effective',
      description: 'Share accommodation and transportation costs with other travelers, making your trip more affordable.'
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Travel with a professional guide and group for enhanced safety and security throughout your trip.'
    },
    {
      icon: '🎯',
      title: 'Expertly Planned',
      description: 'Our experienced team plans every detail of your group tour for a hassle-free travel experience.'
    },
    {
      icon: '🌟',
      title: 'Shared Experiences',
      description: 'Create unforgettable memories with fellow travelers and share amazing experiences together.'
    },
    {
      icon: '📅',
      title: 'Fixed Departures',
      description: 'Regular departure dates throughout the year with guaranteed departures for confirmed bookings.'
    }
  ];

  const groupTours = [
    {
      id: 1,
      name: 'Golden Triangle Explorer',
      category: 'Cultural Tour',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹18,999',
      priceNote: 'per person',
      duration: '6 Days / 5 Nights',
      groupSize: '15-20 People',
      startDate: 'Every Friday',
      difficulty: 'Easy',
      description: 'Explore India\'s most iconic destinations including Delhi, Agra, and Jaipur with a friendly group of travelers.',
      features: ['Taj Mahal Visit', 'Heritage Hotels', 'Local Guide', 'All Meals', 'AC Transport', 'Cultural Shows']
    },
    {
      id: 2,
      name: 'Himalayan Adventure Group',
      category: 'Adventure Tour',
      image: 'https://images.unsplash.com/photo-1464822759844-d150f39bf2c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹32,999',
      priceNote: 'per person',
      duration: '10 Days / 9 Nights',
      groupSize: '8-12 People',
      startDate: 'March to June',
      difficulty: 'Challenging',
      description: 'Join adventurous travelers for an epic Himalayan trek with stunning mountain views and cultural experiences.',
      features: ['Trekking Guide', 'Mountain Lodges', 'All Equipment', 'Permits Included', 'Medical Kit', 'Porter Service']
    },
    {
      id: 3,
      name: 'Goa Beach Group Tour',
      category: 'Beach Holiday',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹15,999',
      priceNote: 'per person',
      duration: '5 Days / 4 Nights',
      groupSize: '20-25 People',
      startDate: 'Every Weekend',
      difficulty: 'Easy',
      description: 'Relax on pristine beaches, enjoy water sports, and experience Goa\'s vibrant nightlife with fun-loving travelers.',
      features: ['Beach Resort', 'Water Sports', 'Sunset Cruise', 'Beach Parties', 'Local Tours', 'Free WiFi']
    },
    {
      id: 4,
      name: 'Rajasthan Royal Heritage',
      category: 'Heritage Tour',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹28,999',
      priceNote: 'per person',
      duration: '8 Days / 7 Nights',
      groupSize: '12-18 People',
      startDate: 'Oct to March',
      difficulty: 'Easy',
      description: 'Discover the royal palaces, magnificent forts, and rich culture of Rajasthan with fellow history enthusiasts.',
      features: ['Palace Hotels', 'Camel Safari', 'Folk Performances', 'Royal Dinners', 'Heritage Walks', 'Photography Tours']
    }
  ];

  const faqs = [
    {
      question: 'What is the typical group size?',
      answer: 'Our group tours typically have 8-25 people depending on the destination and tour type. We maintain small to medium group sizes to ensure personalized attention and better group dynamics.'
    },
    {
      question: 'Are group tours suitable for solo travelers?',
      answer: 'Absolutely! Group tours are perfect for solo travelers as they provide an opportunity to meet like-minded people, share experiences, and travel safely with others.'
    },
    {
      question: 'What happens if I need to cancel?',
      answer: 'Our cancellation policy varies by tour and timing. Generally, cancellations made 30+ days before departure incur minimal charges, while last-minute cancellations may have higher fees.'
    },
    {
      question: 'Are meals included in group tours?',
      answer: 'Most of our group tours include daily breakfast and dinner. Some tours also include lunch. Specific meal inclusions are mentioned in each tour package details.'
    }
  ];

  const handleBookNow = (tourData) => {
    setSelectedPackage(tourData);
    setIsBookingModalOpen(true);
  };

  return (
    <div style={groupToursStyles.container}>
      {/* Header */}
      <header style={groupToursStyles.header}>
        <div style={groupToursStyles.headerPattern}></div>
        <h1 style={groupToursStyles.title}>Group Tours</h1>
        <p style={groupToursStyles.subtitle}>
          Join fellow travelers and create unforgettable memories together. 
          Experience the joy of shared adventures, new friendships, and cost-effective travel.
        </p>
      </header>

      <div style={groupToursStyles.content}>
        {/* Benefits Section */}
        <div style={groupToursStyles.benefitsSection}>
          <h2 style={groupToursStyles.benefitsTitle}>Why Choose Group Tours?</h2>
          <div style={groupToursStyles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                style={groupToursStyles.benefitCard}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-5px)';
                  e.target.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <span style={groupToursStyles.benefitIcon}>{benefit.icon}</span>
                <h3 style={groupToursStyles.benefitTitle}>{benefit.title}</h3>
                <p style={groupToursStyles.benefitDesc}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tours Grid */}
        <div style={groupToursStyles.toursGrid}>
          {groupTours.map(tour => (
            <div 
              key={tour.id} 
              style={groupToursStyles.tourCard}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-10px)';
                e.target.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)';
              }}
            >
              <img src={tour.image} alt={tour.name} style={groupToursStyles.tourImage} />
              <div style={groupToursStyles.tourContent}>
                <div style={groupToursStyles.tourHeader}>
                  <div>
                    <h3 style={groupToursStyles.tourName}>{tour.name}</h3>
                    <span style={groupToursStyles.tourCategory}>{tour.category}</span>
                  </div>
                  <div style={{textAlign: 'right'}}>
                    <div style={groupToursStyles.tourPrice}>{tour.price}</div>
                    <div style={groupToursStyles.tourPriceNote}>{tour.priceNote}</div>
                  </div>
                </div>

                <div style={groupToursStyles.tourDetails}>
                  <div style={groupToursStyles.detailItem}>
                    <span style={groupToursStyles.detailIcon}>🕒</span>
                    <span>{tour.duration}</span>
                  </div>
                  <div style={groupToursStyles.detailItem}>
                    <span style={groupToursStyles.detailIcon}>👥</span>
                    <span>{tour.groupSize}</span>
                  </div>
                  <div style={groupToursStyles.detailItem}>
                    <span style={groupToursStyles.detailIcon}>📅</span>
                    <span>{tour.startDate}</span>
                  </div>
                  <div style={groupToursStyles.detailItem}>
                    <span style={groupToursStyles.detailIcon}>⭐</span>
                    <span>{tour.difficulty}</span>
                  </div>
                </div>

                <p style={groupToursStyles.tourDescription}>{tour.description}</p>

                <div style={groupToursStyles.tourFeatures}>
                  {tour.features.map((feature, index) => (
                    <span key={index} style={groupToursStyles.feature}>{feature}</span>
                  ))}
                </div>

                <button 
                  style={groupToursStyles.bookBtn}
                  onClick={() => handleBookNow(tour)}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  Join This Group Tour
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div style={groupToursStyles.faqSection}>
          <h2 style={groupToursStyles.faqTitle}>Frequently Asked Questions</h2>
          {faqs.map((faq, index) => (
            <div key={index} style={groupToursStyles.faqItem}>
              <h4 style={groupToursStyles.faqQuestion}>{faq.question}</h4>
              <p style={groupToursStyles.faqAnswer}>{faq.answer}</p>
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
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
};

export default GroupTours;
