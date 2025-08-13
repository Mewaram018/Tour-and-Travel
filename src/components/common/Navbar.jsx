import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const navItems = [
    { 
      path: '/', 
      label: 'Home' 
    },
    { 
      path: '/destinations', 
      label: 'Destinations',
    //   dropdown: [
    //     { path: '/destinations/india', label: 'India Tours' },
    //     { path: '/destinations/international', label: 'International' },
    //     { path: '/destinations/kashmir', label: 'Kashmir' },
    //     { path: '/destinations/rajasthan', label: 'Rajasthan' },
    //     { path: '/destinations/goa', label: 'Goa' },
    //     { path: '/destinations/kerala', label: 'Kerala' }
    //   ]
    },
    { 
    //   path: '/destinations', 
      label: 'Services',
      dropdown: [
        { path: '/grouptour', label: 'Group Tours' },
        { path: '/honeymoon', label: 'Honeymoon Tours' },
        { path: '/Luxurytour', label: 'Luxury Tours' },
        { path: '/Privatetour', label: 'Private Tours' },
        ]
    },
    { 
      path: '/packages', 
      label: 'Tour Packages',
    //   dropdown: [
    //     { path: '/packages/group-tours', label: 'Group Tours' },
    //     { path: '/packages/private-tours', label: 'Private Tours' },
    //     { path: '/packages/luxury-tours', label: 'Luxury Tours' },
    //     { path: '/packages/adventure-tours', label: 'Adventure Tours' },
    //     { path: '/packages/honeymoon', label: 'Honeymoon Packages' }
    //   ]
    },
    { 
      path: '/accommodation', 
      label: 'Hotels & Stays' 
    },
    { 
      path: '/about', 
      label: 'About Us' 
    },
    { 
      path: '/blog', 
      label: 'Travel Blog' 
    },
    { 
      path: '/contact', 
      label: 'Contact' 
    }
  ];

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <div className="logo-content">
            <span className="logo-icon">✈️</span>
            <div className="logo-text">
              <span className="brand-name">TravelWise</span>
              <span className="brand-tagline">Explore Beyond</span>
            </div>
          </div>
        </Link>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navItems.map((item, index) => (
            <div 
              key={item.path} 
              className={`nav-item ${item.dropdown ? 'dropdown' : ''}`}
              onMouseEnter={() => item.dropdown && setActiveDropdown(index)}
              onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
            >
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => item.dropdown && handleDropdownToggle(index)}
              >
                {item.label}
                {item.dropdown && <span className="dropdown-arrow">▼</span>}
              </Link>
              
              {item.dropdown && (
                <div className={`dropdown-menu ${activeDropdown === index ? 'active' : ''}`}>
                  {item.dropdown.map((dropItem) => (
                    <Link
                      key={dropItem.path}
                      to={dropItem.path}
                      className="dropdown-link"
                      onClick={() => setIsOpen(false)}
                    >
                      {dropItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          <div className="nav-cta">
            <Link to="/booking" className="nav-cta-btn">
              <span className="cta-icon">🎯</span>
              Book Now
            </Link>
            <a href="tel:+919876543210" className="nav-phone-btn">
              <span className="phone-icon">📞</span>
              Call Us
            </a>
          </div>
        </div>
        
        {/* <div className="nav-actions">
          <button className="search-toggle" aria-label="Search">
            <span>🔍</span>
          </button>
          <div className={`nav-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div> */}
      </div>
    </nav>
  );
};

export default Navbar;
