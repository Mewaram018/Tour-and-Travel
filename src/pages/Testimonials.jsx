import React from 'react';

const Testimonials = () => {
  const testimonialStyles = {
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
    testimonialGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem'
    },
    testimonialCard: {
      background: 'white',
      padding: '2rem',
      borderRadius: '15px',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    rating: {
      fontSize: '1.5rem',
      marginBottom: '1rem',
      color: '#ffd700'
    },
    quote: {
      fontSize: '1.1rem',
      fontStyle: 'italic',
      color: '#555',
      marginBottom: '2rem',
      lineHeight: '1.6'
    },
    author: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      justifyContent: 'center'
    },
    authorImage: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    authorInfo: {
      textAlign: 'left'
    },
    authorName: {
      fontWeight: '600',
      color: '#333'
    },
    authorLocation: {
      color: '#666',
      fontSize: '0.9rem'
    }
  };

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'Amazing experience! The Kashmir trip was perfectly organized with beautiful accommodations and excellent guides.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b29c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      comment: 'Excellent service and beautiful accommodations in Rajasthan. The team made our honeymoon unforgettable.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'Anita Verma',
      location: 'Bangalore',
      rating: 5,
      comment: 'Professional team, great itinerary, and amazing memories. Highly recommend TravelWise for family trips.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <div style={testimonialStyles.container}>
      <header style={testimonialStyles.header}>
        <h1 style={testimonialStyles.title}>Customer Testimonials</h1>
        <p style={testimonialStyles.subtitle}>Real experiences from our happy travelers</p>
      </header>

      <div style={testimonialStyles.content}>
        <div style={testimonialStyles.testimonialGrid}>
          {testimonials.map(testimonial => (
            <div key={testimonial.id} style={testimonialStyles.testimonialCard}>
              <div style={testimonialStyles.rating}>
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p style={testimonialStyles.quote}>"{testimonial.comment}"</p>
              <div style={testimonialStyles.author}>
                <img src={testimonial.image} alt={testimonial.name} style={testimonialStyles.authorImage} />
                <div style={testimonialStyles.authorInfo}>
                  <div style={testimonialStyles.authorName}>{testimonial.name}</div>
                  <div style={testimonialStyles.authorLocation}>{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
