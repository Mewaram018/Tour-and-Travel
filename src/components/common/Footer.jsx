import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const currentYear = new Date().getFullYear();

  const footerStyles = {
    footer: {
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    },
    
    // Animated Background Elements
    backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(102, 126, 234, 0.05) 0%, transparent 50%)
      `,
      animation: 'float 20s ease-in-out infinite'
    },

    // Newsletter Section
    newsletterSection: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '4rem 0',
      position: 'relative',
      overflow: 'hidden'
    },
    
    newsletterBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.1) 75%),
        linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.1) 75%)
      `,
      backgroundSize: '60px 60px',
      backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px',
      opacity: 0.3
    },
    
    newsletterContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      position: 'relative',
      zIndex: 2
    },
    
    newsletterContent: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '3rem',
      alignItems: 'center'
    },
    
    newsletterText: {
      textAlign: 'left'
    },
    
    newsletterTitle: {
      fontSize: '2.8rem',
      fontWeight: '800',
      marginBottom: '1rem',
      lineHeight: '1.2',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    
    newsletterSubtitle: {
      fontSize: '1.3rem',
      opacity: 0.9,
      lineHeight: '1.6',
      marginBottom: '2rem'
    },
    
    newsletterBenefits: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.8rem'
    },
    
    benefit: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      fontSize: '1rem',
      opacity: 0.95
    },
    
    benefitIcon: {
      background: 'rgba(255,255,255,0.2)',
      borderRadius: '50%',
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.8rem'
    },
    
    newsletterForm: {
      background: 'rgba(255,255,255,0.15)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '2.5rem',
      border: '1px solid rgba(255,255,255,0.2)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
    },
    
    formTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      marginBottom: '1.5rem',
      textAlign: 'center'
    },
    
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    },
    
    emailInput: {
      padding: '16px 20px',
      borderRadius: '50px',
      border: '2px solid rgba(255,255,255,0.3)',
      background: 'rgba(255,255,255,0.1)',
      color: 'white',
      fontSize: '1rem',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    
    emailInputFocus: {
      borderColor: 'rgba(255,255,255,0.6)',
      background: 'rgba(255,255,255,0.2)'
    },
    
    subscribeBtn: {
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
      color: '#667eea',
      border: 'none',
      padding: '16px 32px',
      borderRadius: '50px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 30px rgba(255,255,255,0.2)'
    },

    // Main Footer Content
    mainFooter: {
      padding: '5rem 0 2rem',
      position: 'relative',
      zIndex: 2
    },
    
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 20px'
    },
    
    footerGrid: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr 1.2fr',
      gap: '4rem',
      marginBottom: '3rem'
    },
    
    // Company Info Column
    companyColumn: {
      paddingRight: '2rem'
    },
    
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '2rem'
    },
    
    logoIcon: {
      fontSize: '3rem',
      filter: 'drop-shadow(0 4px 8px rgba(102, 126, 234, 0.3))'
    },
    
    logoText: {
      display: 'flex',
      flexDirection: 'column'
    },
    
    brandName: {
      fontSize: '2.2rem',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      lineHeight: '1'
    },
    
    brandTagline: {
      fontSize: '0.85rem',
      color: '#a0a0a0',
      fontWeight: '500',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      marginTop: '2px'
    },
    
    companyDescription: {
      fontSize: '1.05rem',
      lineHeight: '1.8',
      color: '#d0d0d0',
      marginBottom: '2rem'
    },
    
    // Company Stats
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    
    statCard: {
      background: 'rgba(102, 126, 234, 0.1)',
      border: '1px solid rgba(102, 126, 234, 0.2)',
      borderRadius: '12px',
      padding: '1.5rem',
      textAlign: 'center',
      transition: 'all 0.3s ease'
    },
    
    statNumber: {
      fontSize: '2rem',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '0.3rem'
    },
    
    statLabel: {
      fontSize: '0.85rem',
      color: '#a0a0a0',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      fontWeight: '600'
    },

    // Footer Columns
    footerColumn: {
      display: 'flex',
      flexDirection: 'column'
    },
    
    columnTitle: {
      fontSize: '1.4rem',
      fontWeight: '700',
      marginBottom: '2rem',
      color: 'white',
      position: 'relative',
      paddingBottom: '0.5rem'
    },
    
    columnTitleUnderline: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '40px',
      height: '3px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '2px'
    },
    
    footerLinks: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    },
    
    footerLink: {
      color: '#d0d0d0',
      textDecoration: 'none',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      padding: '0.5rem 0',
      borderRadius: '6px',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem'
    },
    
    linkIcon: {
      fontSize: '1.1rem',
      opacity: 0.7,
      transition: 'all 0.3s ease'
    },
    
    footerLinkHover: {
      color: '#667eea',
      transform: 'translateX(5px)'
    },

    // Contact Column
    contactColumn: {
      background: 'rgba(102, 126, 234, 0.05)',
      borderRadius: '20px',
      padding: '2rem',
      border: '1px solid rgba(102, 126, 234, 0.1)'
    },
    
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1rem',
      marginBottom: '2rem',
      padding: '1rem',
      background: 'rgba(255,255,255,0.05)',
      borderRadius: '12px',
      transition: 'all 0.3s ease'
    },
    
    contactIcon: {
      fontSize: '1.5rem',
      marginTop: '0.2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    
    contactContent: {
      flex: 1
    },
    
    contactLabel: {
      fontSize: '1rem',
      fontWeight: '700',
      color: 'white',
      marginBottom: '0.5rem'
    },
    
    contactText: {
      color: '#d0d0d0',
      lineHeight: '1.6',
      fontSize: '0.95rem'
    },
    
    contactLink: {
      color: '#667eea',
      textDecoration: 'none',
      transition: 'color 0.3s ease'
    },

    // Social Media Section
    socialSection: {
      textAlign: 'center',
      marginTop: '3rem'
    },
    
    socialTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      marginBottom: '1.5rem',
      color: 'white'
    },
    
    socialLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1rem',
      marginBottom: '2rem'
    },
    
    socialLink: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      borderRadius: '15px',
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))',
      border: '1px solid rgba(102, 126, 234, 0.3)',
      color: 'white',
      textDecoration: 'none',
      fontSize: '1.3rem',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    },
    
    socialLinkHover: {
      transform: 'translateY(-3px) scale(1.1)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)'
    },

    // Footer Bottom
    footerBottom: {
      background: 'rgba(0,0,0,0.3)',
      borderTop: '1px solid rgba(102, 126, 234, 0.2)',
      padding: '2rem 0',
      marginTop: '3rem'
    },
    
    bottomContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '2rem'
    },
    
    copyright: {
      color: '#a0a0a0',
      fontSize: '0.95rem'
    },
    
    bottomLinks: {
      display: 'flex',
      gap: '2rem',
      flexWrap: 'wrap'
    },
    
    bottomLink: {
      color: '#d0d0d0',
      textDecoration: 'none',
      fontSize: '0.9rem',
      transition: 'color 0.3s ease',
      position: 'relative'
    },

    // WhatsApp Float
    whatsappFloat: {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      zIndex: 10000
    },
    
    whatsappBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      background: 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '50px',
      textDecoration: 'none',
      boxShadow: '0 10px 30px rgba(37, 211, 102, 0.4)',
      transition: 'all 0.3s ease',
      animation: 'pulse 2s infinite'
    },
    
    whatsappIcon: {
      fontSize: '1.8rem'
    },
    
    whatsappText: {
      fontWeight: '600',
      whiteSpace: 'nowrap'
    }
  };

  // Navigation links data with icons
  const navigationLinks = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/about', label: 'About Us', icon: '👥' },
    { path: '/destinations', label: 'Destinations', icon: '🌍' },
    { path: '/packages', label: 'Tour Packages', icon: '📦' },
    { path: '/accommodation', label: 'Hotels', icon: '🏨' },
    { path: '/blog', label: 'Travel Blog', icon: '📝' }
  ];

  const servicesLinks = [
    { path: '/booking', label: 'Book Now', icon: '🎯' },
    { path: '/packages/group-tours', label: 'Group Tours', icon: '👥' },
    { path: '/packages/private-tours', label: 'Private Tours', icon: '🚗' },
    { path: '/packages/luxury-tours', label: 'Luxury Tours', icon: '💎' },
    { path: '/packages/honeymoon', label: 'Honeymoon', icon: '💕' },
    { path: '/transport', label: 'Transport', icon: '🚌' }
  ];

  const supportLinks = [
    { path: '/contact', label: 'Contact Us', icon: '📞' },
    { path: '/faq', label: 'FAQ', icon: '❓' },
    { path: '/testimonials', label: 'Testimonials', icon: '⭐' },
    { path: '/privacy-policy', label: 'Privacy Policy', icon: '🔒' },
    { path: '/terms-conditions', label: 'Terms & Conditions', icon: '📋' },
    { path: '/refund-policy', label: 'Refund Policy', icon: '💰' }
  ];

  const destinationLinks = [
    { path: '/destinations/kashmir', label: 'Kashmir Tours', icon: '🏔️' },
    { path: '/destinations/rajasthan', label: 'Rajasthan Tours', icon: '🏰' },
    { path: '/destinations/goa', label: 'Goa Packages', icon: '🏖️' },
    { path: '/destinations/kerala', label: 'Kerala Backwaters', icon: '🛶' },
    { path: '/destinations/dubai', label: 'Dubai Packages', icon: '🏙️' },
    { path: '/destinations/thailand', label: 'Thailand Tours', icon: '🏝️' }
  ];

  const companyStats = [
    { number: '10+', label: 'Years Experience' },
    { number: '5000+', label: 'Happy Travelers' },
    { number: '50+', label: 'Destinations' },
    { number: '100+', label: 'Tour Packages' }
  ];

  const newsletterBenefits = [
    { icon: '✈️', text: 'Exclusive travel deals and discounts' },
    { icon: '🎯', text: 'Early bird offers on new packages' },
    { icon: '📸', text: 'Travel tips and destination guides' },
    { icon: '🎉', text: 'Special seasonal promotions' }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing! Welcome to TravelWise newsletter, ${email}`);
      setEmail('');
    }
  };

  return (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.backgroundPattern}></div>

      {/* Newsletter Section */}
      <div style={footerStyles.newsletterSection}>
        <div style={footerStyles.newsletterBackground}></div>
        <div style={footerStyles.newsletterContainer}>
          <div style={footerStyles.newsletterContent}>
            <div style={footerStyles.newsletterText}>
              <h3 style={footerStyles.newsletterTitle}>
                Stay Updated with TravelWise
              </h3>
              <p style={footerStyles.newsletterSubtitle}>
                Get exclusive travel deals, destination insights, and insider tips delivered straight to your inbox!
              </p>
              <div style={footerStyles.newsletterBenefits}>
                {newsletterBenefits.map((benefit, index) => (
                  <div key={index} style={footerStyles.benefit}>
                    <div style={footerStyles.benefitIcon}>{benefit.icon}</div>
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div style={footerStyles.newsletterForm}>
              <h4 style={footerStyles.formTitle}>Join 10,000+ Travelers</h4>
              <form onSubmit={handleNewsletterSubmit}>
                <div style={footerStyles.inputGroup}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    style={footerStyles.emailInput}
                    required
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(255,255,255,0.6)';
                      e.target.style.background = 'rgba(255,255,255,0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255,255,255,0.3)';
                      e.target.style.background = 'rgba(255,255,255,0.1)';
                    }}
                  />
                  <button
                    type="submit"
                    style={footerStyles.subscribeBtn}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 15px 40px rgba(255,255,255,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 10px 30px rgba(255,255,255,0.2)';
                    }}
                  >
                    Subscribe Now 🚀
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div style={footerStyles.mainFooter}>
        <div style={footerStyles.container}>
          <div style={footerStyles.footerGrid}>
            {/* Company Info Column */}
            <div style={footerStyles.companyColumn}>
              <div style={footerStyles.logoSection}>
                <span style={footerStyles.logoIcon}>✈️</span>
                <div style={footerStyles.logoText}>
                  <div style={footerStyles.brandName}>TravelWise</div>
                  <div style={footerStyles.brandTagline}>Explore Beyond</div>
                </div>
              </div>
              
              <p style={footerStyles.companyDescription}>
                Your trusted travel partner since 2013. We create personalized travel experiences 
                with premium accommodations, private transportation, and expert local guides. 
                Making every journey memorable and hassle-free.
              </p>
              
              <div style={footerStyles.statsGrid}>
                {companyStats.map((stat, index) => (
                  <div 
                    key={index} 
                    style={footerStyles.statCard}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(102, 126, 234, 0.2)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(102, 126, 234, 0.1)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <div style={footerStyles.statNumber}>{stat.number}</div>
                    <div style={footerStyles.statLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            <div style={footerStyles.footerColumn}>
              <h4 style={footerStyles.columnTitle}>
                Navigation
                <span style={footerStyles.columnTitleUnderline}></span>
              </h4>
              <ul style={footerStyles.footerLinks}>
                {navigationLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      style={footerStyles.footerLink}
                      onMouseEnter={(e) => {
                        e.target.style.color = '#667eea';
                        e.target.style.transform = 'translateX(5px)';
                        const icon = e.target.querySelector('.link-icon');
                        if (icon) icon.style.opacity = '1';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = '#d0d0d0';
                        e.target.style.transform = 'translateX(0)';
                        const icon = e.target.querySelector('.link-icon');
                        if (icon) icon.style.opacity = '0.7';
                      }}
                    >
                      <span className="link-icon" style={footerStyles.linkIcon}>{link.icon}</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div style={footerStyles.footerColumn}>
              <h4 style={footerStyles.columnTitle}>
                Our Services
                <span style={footerStyles.columnTitleUnderline}></span>
              </h4>
              <ul style={footerStyles.footerLinks}>
                {servicesLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      style={footerStyles.footerLink}
                      onMouseEnter={(e) => {
                        e.target.style.color = '#667eea';
                        e.target.style.transform = 'translateX(5px)';
                        const icon = e.target.querySelector('.link-icon');
                        if (icon) icon.style.opacity = '1';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = '#d0d0d0';
                        e.target.style.transform = 'translateX(0)';
                        const icon = e.target.querySelector('.link-icon');
                        if (icon) icon.style.opacity = '0.7';
                      }}
                    >
                      <span className="link-icon" style={footerStyles.linkIcon}>{link.icon}</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Help */}
            <div style={footerStyles.footerColumn}>
              <h4 style={footerStyles.columnTitle}>
                Support & Help
                <span style={footerStyles.columnTitleUnderline}></span>
              </h4>
              <ul style={footerStyles.footerLinks}>
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      style={footerStyles.footerLink}
                      onMouseEnter={(e) => {
                        e.target.style.color = '#667eea';
                        e.target.style.transform = 'translateX(5px)';
                        const icon = e.target.querySelector('.link-icon');
                        if (icon) icon.style.opacity = '1';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = '#d0d0d0';
                        e.target.style.transform = 'translateX(0)';
                        const icon = e.target.querySelector('.link-icon');
                        if (icon) icon.style.opacity = '0.7';
                      }}
                    >
                      <span className="link-icon" style={footerStyles.linkIcon}>{link.icon}</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div style={footerStyles.contactColumn}>
              <h4 style={footerStyles.columnTitle}>
                Get In Touch
                <span style={footerStyles.columnTitleUnderline}></span>
              </h4>
              
              <div 
                style={footerStyles.contactItem}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.05)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={footerStyles.contactIcon}>📍</div>
                <div style={footerStyles.contactContent}>
                  <div style={footerStyles.contactLabel}>Office Address</div>
                  <div style={footerStyles.contactText}>
                    123 Travel Street, Connaught Place<br />
                    New Delhi, India - 110001
                  </div>
                </div>
              </div>

              <div 
                style={footerStyles.contactItem}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.05)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={footerStyles.contactIcon}>📞</div>
                <div style={footerStyles.contactContent}>
                  <div style={footerStyles.contactLabel}>Phone Numbers</div>
                  <div style={footerStyles.contactText}>
                    <a href="tel:+919876543210" style={footerStyles.contactLink}>+91 98765 43210</a><br />
                    <a href="tel:+911234567890" style={footerStyles.contactLink}>+91 12345 67890</a>
                  </div>
                </div>
              </div>

              <div 
                style={footerStyles.contactItem}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.05)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={footerStyles.contactIcon}>✉️</div>
                <div style={footerStyles.contactContent}>
                  <div style={footerStyles.contactLabel}>Email Addresses</div>
                  <div style={footerStyles.contactText}>
                    <a href="mailto:info@travelwise.com" style={footerStyles.contactLink}>info@travelwise.com</a><br />
                    <a href="mailto:bookings@travelwise.com" style={footerStyles.contactLink}>bookings@travelwise.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div style={footerStyles.socialSection}>
            <h4 style={footerStyles.socialTitle}>Connect With Us</h4>
            <div style={footerStyles.socialLinks}>
              {[
                { icon: '📘', label: 'Facebook', url: '#' },
                { icon: '📷', label: 'Instagram', url: '#' },
                { icon: '🐦', label: 'Twitter', url: '#' },
                { icon: '📺', label: 'YouTube', url: '#' },
                { icon: '💼', label: 'LinkedIn', url: '#' },
                { icon: '💬', label: 'WhatsApp', url: 'https://wa.me/919876543210' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  style={footerStyles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px) scale(1.1)';
                    e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                    e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0) scale(1)';
                    e.target.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={footerStyles.footerBottom}>
        <div style={footerStyles.container}>
          <div style={footerStyles.bottomContent}>
            <div style={footerStyles.copyright}>
              © {currentYear} TravelWise. All rights reserved. Made with ❤️ for travelers.
            </div>
            <div style={footerStyles.bottomLinks}>
              {[
                { path: '/privacy-policy', label: 'Privacy Policy' },
                { path: '/terms-conditions', label: 'Terms & Conditions' },
                { path: '/refund-policy', label: 'Refund Policy' },
                { path: '/sitemap', label: 'Sitemap' }
              ].map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  style={footerStyles.bottomLink}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#667eea';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#d0d0d0';
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div style={footerStyles.whatsappFloat}>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          style={footerStyles.whatsappBtn}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px) scale(1.05)';
            e.target.style.boxShadow = '0 15px 40px rgba(37, 211, 102, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 10px 30px rgba(37, 211, 102, 0.4)';
          }}
        >
          <span style={footerStyles.whatsappIcon}>💬</span>
          <span style={footerStyles.whatsappText}>Chat with us</span>
        </a>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4); }
          50% { box-shadow: 0 10px 30px rgba(37, 211, 102, 0.6); }
          100% { box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4); }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
