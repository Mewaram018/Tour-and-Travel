import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const contactStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh'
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
      opacity: 0.9,
      maxWidth: '600px',
      margin: '0 auto'
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '4rem 20px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '4rem',
      alignItems: 'start'
    },
    contactInfo: {
      background: 'white',
      padding: '3rem',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    },
    infoTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    infoItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1.5rem',
      marginBottom: '2rem',
      padding: '1.5rem',
      background: 'rgba(102, 126, 234, 0.05)',
      borderRadius: '12px',
      borderLeft: '4px solid #667eea'
    },
    infoIcon: {
      fontSize: '2rem',
      marginTop: '0.2rem'
    },
    infoContent: {
      flex: 1
    },
    infoLabel: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '0.5rem'
    },
    infoText: {
      color: '#666',
      lineHeight: '1.6'
    },
    contactForm: {
      background: 'white',
      padding: '3rem',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    },
    formTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      marginBottom: '2rem',
      color: '#333'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '600',
      color: '#333'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.3s ease'
    },
    inputFocus: {
      borderColor: '#667eea',
      outline: 'none'
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      minHeight: '120px',
      resize: 'vertical'
    },
    submitBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '25px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      transition: 'transform 0.3s ease'
    },
    socialLinks: {
      display: 'flex',
      gap: '1rem',
      marginTop: '2rem',
      justifyContent: 'center'
    },
    socialLink: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      textDecoration: 'none',
      transition: 'transform 0.3s ease'
    },
    mapSection: {
      gridColumn: '1 / -1',
      marginTop: '4rem'
    },
    mapTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    mapContainer: {
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      height: '400px'
    },
    mapPlaceholder: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)',
      color: '#667eea',
      fontSize: '1.2rem',
      fontWeight: '600'
    },
    emergencyContact: {
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
      color: 'white',
      padding: '2rem',
      borderRadius: '15px',
      textAlign: 'center',
      marginTop: '2rem'
    },
    emergencyTitle: {
      fontSize: '1.3rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    emergencyText: {
      marginBottom: '1rem'
    },
    emergencyPhone: {
      fontSize: '1.5rem',
      fontWeight: '700',
      textDecoration: 'none',
      color: 'white'
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div style={contactStyles.container}>
      {/* Header */}
      <header style={contactStyles.header}>
        <h1 style={contactStyles.title}>Contact Us</h1>
        <p style={contactStyles.subtitle}>
          Get in touch with our travel experts and let's plan your perfect journey
        </p>
      </header>

      <div style={contactStyles.content}>
        {/* Contact Information */}
        <div style={contactStyles.contactInfo}>
          <h2 style={contactStyles.infoTitle}>Get in Touch</h2>
          
          <div style={contactStyles.infoItem}>
            <div style={contactStyles.infoIcon}>📍</div>
            <div style={contactStyles.infoContent}>
              <div style={contactStyles.infoLabel}>Office Address</div>
              <div style={contactStyles.infoText}>
                123 Travel Street, Connaught Place<br />
                New Delhi, India - 110001
              </div>
            </div>
          </div>

          <div style={contactStyles.infoItem}>
            <div style={contactStyles.infoIcon}>📞</div>
            <div style={contactStyles.infoContent}>
              <div style={contactStyles.infoLabel}>Phone Numbers</div>
              <div style={contactStyles.infoText}>
                <a href="tel:+919876543210" style={{color: '#667eea', textDecoration: 'none'}}>+91 98765 43210</a><br />
                <a href="tel:+911234567890" style={{color: '#667eea', textDecoration: 'none'}}>+91 12345 67890</a>
              </div>
            </div>
          </div>

          <div style={contactStyles.infoItem}>
            <div style={contactStyles.infoIcon}>✉️</div>
            <div style={contactStyles.infoContent}>
              <div style={contactStyles.infoLabel}>Email Addresses</div>
              <div style={contactStyles.infoText}>
                <a href="mailto:info@travelwise.com" style={{color: '#667eea', textDecoration: 'none'}}>info@travelwise.com</a><br />
                <a href="mailto:bookings@travelwise.com" style={{color: '#667eea', textDecoration: 'none'}}>bookings@travelwise.com</a>
              </div>
            </div>
          </div>

          <div style={contactStyles.infoItem}>
            <div style={contactStyles.infoIcon}>⏰</div>
            <div style={contactStyles.infoContent}>
              <div style={contactStyles.infoLabel}>Working Hours</div>
              <div style={contactStyles.infoText}>
                Monday - Saturday: 9:00 AM - 7:00 PM<br />
                Sunday: 10:00 AM - 5:00 PM
              </div>
            </div>
          </div>

          <div style={contactStyles.emergencyContact}>
            <h3 style={contactStyles.emergencyTitle}>24/7 Emergency Support</h3>
            <p style={contactStyles.emergencyText}>For urgent travel assistance</p>
            <a href="tel:+919999999999" style={contactStyles.emergencyPhone}>+91 99999 99999</a>
          </div>

          <div style={contactStyles.socialLinks}>
            <a href="#" style={contactStyles.socialLink}>📘</a>
            <a href="#" style={contactStyles.socialLink}>📷</a>
            <a href="#" style={contactStyles.socialLink}>🐦</a>
            <a href="#" style={contactStyles.socialLink}>💼</a>
            <a href="https://wa.me/919876543210" style={contactStyles.socialLink}>💬</a>
          </div>
        </div>

        {/* Contact Form */}
        <div style={contactStyles.contactForm}>
          <h2 style={contactStyles.formTitle}>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div style={contactStyles.formRow}>
              <div style={contactStyles.formGroup}>
                <label style={contactStyles.label}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={contactStyles.input}
                  required
                />
              </div>
              <div style={contactStyles.formGroup}>
                <label style={contactStyles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={contactStyles.input}
                  required
                />
              </div>
            </div>

            <div style={contactStyles.formRow}>
              <div style={contactStyles.formGroup}>
                <label style={contactStyles.label}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={contactStyles.input}
                />
              </div>
              <div style={contactStyles.formGroup}>
                <label style={contactStyles.label}>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  style={contactStyles.input}
                  required
                />
              </div>
            </div>

            <div style={contactStyles.formGroup}>
              <label style={contactStyles.label}>Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                style={contactStyles.textarea}
                placeholder="Tell us about your travel plans or any questions you have..."
                required
              />
            </div>

            <button 
              type="submit" 
              style={contactStyles.submitBtn}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Map Section */}
        <div style={contactStyles.mapSection}>
          <h2 style={contactStyles.mapTitle}>Find Us Here</h2>
          <div style={contactStyles.mapContainer}>
            <div style={contactStyles.mapPlaceholder}>
              📍 Interactive Map - 123 Travel Street, Connaught Place, New Delhi
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
