import React from 'react';

const AboutUs = () => {
  const aboutStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh'
    },
    heroSection: {
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9)), url("https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      padding: '100px 0',
      textAlign: 'center'
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: '700',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      opacity: 0.9,
      maxWidth: '600px',
      margin: '0 auto'
    },
    section: {
      padding: '80px 20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    sectionTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '3rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    storyGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '4rem',
      alignItems: 'center',
      marginBottom: '5rem'
    },
    storyImage: {
      width: '100%',
      borderRadius: '15px',
      boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
    },
    storyText: {
      fontSize: '1.1rem',
      lineHeight: '1.8',
      color: '#555',
      textAlign: 'justify'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '2rem',
      margin: '4rem 0'
    },
    statCard: {
      textAlign: 'center',
      padding: '2rem',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)',
      borderRadius: '15px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.05)'
    },
    statNumber: {
      fontSize: '3rem',
      fontWeight: '700',
      color: '#667eea',
      marginBottom: '0.5rem'
    },
    statLabel: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333'
    },
    teamGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      margin: '3rem 0'
    },
    teamCard: {
      background: 'white',
      borderRadius: '15px',
      padding: '2rem',
      textAlign: 'center',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease'
    },
    teamImage: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      objectFit: 'cover',
      margin: '0 auto 1rem',
      border: '4px solid #667eea'
    },
    teamName: {
      fontSize: '1.3rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '0.5rem'
    },
    teamRole: {
      color: '#667eea',
      fontWeight: '500',
      marginBottom: '1rem'
    },
    teamBio: {
      color: '#666',
      lineHeight: '1.6',
      fontSize: '0.9rem'
    },
    valuesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      margin: '3rem 0'
    },
    valueCard: {
      padding: '2rem',
      background: 'white',
      borderRadius: '15px',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      borderLeft: '5px solid #667eea'
    },
    valueIcon: {
      fontSize: '2.5rem',
      marginBottom: '1rem'
    },
    valueTitle: {
      fontSize: '1.4rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '1rem'
    },
    valueDesc: {
      color: '#666',
      lineHeight: '1.6'
    },
    ctaSection: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '80px 20px',
      textAlign: 'center',
      borderRadius: '20px',
      margin: '4rem 0'
    },
    ctaTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    ctaText: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
      opacity: 0.9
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
    }
  };

  const stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '5000+', label: 'Happy Travelers' },
    { number: '50+', label: 'Destinations' },
    { number: '100+', label: 'Tour Packages' }
  ];

  const team = [
    {
      name: 'Rahul Gupta',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'Travel enthusiast with 15+ years in tourism industry'
    },
    {
      name: 'Priya Singh',
      role: 'Travel Director',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b29c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'Expert in destination planning and customer relations'
    },
    {
      name: 'Arjun Kumar',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'Ensures smooth operations and quality service delivery'
    }
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Our Mission',
      description: 'To create unforgettable travel experiences that connect people with diverse cultures, breathtaking destinations, and lifelong memories.'
    },
    {
      icon: '👁️',
      title: 'Our Vision',
      description: 'To be the leading travel company that makes exploring the world accessible, sustainable, and extraordinary for every traveler.'
    },
    {
      icon: '💎',
      title: 'Our Values',
      description: 'Integrity, Excellence, Sustainability, and Customer-centricity guide everything we do in creating exceptional travel experiences.'
    }
  ];

  return (
    <div style={aboutStyles.container}>
      {/* Hero Section */}
      <section style={aboutStyles.heroSection}>
        <h1 style={aboutStyles.heroTitle}>About TravelWise</h1>
        <p style={aboutStyles.heroSubtitle}>
          Your trusted travel partner for over a decade, creating extraordinary journeys and lasting memories
        </p>
      </section>

      {/* Our Story */}
      <section style={aboutStyles.section}>
        <h2 style={aboutStyles.sectionTitle}>Our Story</h2>
        <div style={aboutStyles.storyGrid}>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Our Journey" 
              style={aboutStyles.storyImage}
            />
          </div>
          <div>
            <p style={aboutStyles.storyText}>
              Founded in 2013 with a simple vision - to make travel dreams come true. What started as a small family business 
              has grown into one of India's most trusted travel companies. We believe that travel is not just about visiting 
              places; it's about experiencing cultures, creating connections, and building memories that last a lifetime.
            </p>
            <br />
            <p style={aboutStyles.storyText}>
              Over the years, we have helped thousands of travelers explore incredible destinations across India and around 
              the world. From the serene backwaters of Kerala to the majestic palaces of Rajasthan, from the pristine beaches 
              of Goa to the adventurous landscapes of Ladakh - we have crafted journeys that exceed expectations.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div style={aboutStyles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} style={aboutStyles.statCard}>
              <div style={aboutStyles.statNumber}>{stat.number}</div>
              <div style={aboutStyles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section style={aboutStyles.section}>
        <h2 style={aboutStyles.sectionTitle}>Our Mission, Vision & Values</h2>
        <div style={aboutStyles.valuesGrid}>
          {values.map((value, index) => (
            <div key={index} style={aboutStyles.valueCard}>
              <div style={aboutStyles.valueIcon}>{value.icon}</div>
              <h3 style={aboutStyles.valueTitle}>{value.title}</h3>
              <p style={aboutStyles.valueDesc}>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={aboutStyles.section}>
        <h2 style={aboutStyles.sectionTitle}>Meet Our Team</h2>
        <div style={aboutStyles.teamGrid}>
          {team.map((member, index) => (
            <div 
              key={index} 
              style={aboutStyles.teamCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img src={member.image} alt={member.name} style={aboutStyles.teamImage} />
              <h3 style={aboutStyles.teamName}>{member.name}</h3>
              <p style={aboutStyles.teamRole}>{member.role}</p>
              <p style={aboutStyles.teamBio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={aboutStyles.section}>
        <div style={aboutStyles.ctaSection}>
          <h2 style={aboutStyles.ctaTitle}>Ready to Start Your Journey?</h2>
          <p style={aboutStyles.ctaText}>Let our experienced team create your perfect travel experience</p>
          <a href="/contact" style={aboutStyles.ctaBtn}>Get in Touch</a>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
