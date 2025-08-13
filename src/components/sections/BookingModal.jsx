import React, { useState } from 'react';

const BookingModal = ({ isOpen, onClose, packageData = {} }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: '',
    email: '',
    phone: '',
    alternatePhone: '',
    
    // Trip Details
    destination: packageData.name || '',
    packageType: packageData.category || '',
    startDate: '',
    endDate: '',
    travelers: 1,
    rooms: 1,
    
    // Preferences
    accommodation: '3-star',
    mealPlan: 'breakfast-dinner',
    transport: 'ac-bus',
    
    // Additional Details
    specialRequests: '',
    emergencyContact: '',
    previousTravel: false,
    newsletter: true
  });

  const modalStyles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000,
      padding: '20px',
      opacity: isOpen ? 1 : 0,
      visibility: isOpen ? 'visible' : 'hidden',
      transition: 'all 0.3s ease'
    },
    modal: {
      background: 'white',
      borderRadius: '20px',
      width: '100%',
      maxWidth: '600px',
      maxHeight: '90vh',
      overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      transform: isOpen ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(20px)',
      transition: 'all 0.3s ease'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      position: 'relative'
    },
    closeBtn: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      background: 'rgba(255,255,255,0.2)',
      border: 'none',
      color: 'white',
      fontSize: '1.5rem',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.3s ease'
    },
    title: {
      fontSize: '2rem',
      fontWeight: '700',
      marginBottom: '0.5rem'
    },
    subtitle: {
      opacity: 0.9,
      fontSize: '1.1rem'
    },
    content: {
      padding: '2rem',
      maxHeight: '60vh',
      overflowY: 'auto'
    },
    progressBar: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '2rem',
      background: 'rgba(102, 126, 234, 0.1)',
      padding: '1rem',
      borderRadius: '10px'
    },
    step: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flex: 1
    },
    stepNumber: {
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '600',
      fontSize: '0.9rem',
      marginBottom: '0.3rem',
      transition: 'all 0.3s ease'
    },
    stepActive: {
      background: '#667eea',
      color: 'white'
    },
    stepInactive: {
      background: '#e1e5e9',
      color: '#666'
    },
    stepLabel: {
      fontSize: '0.8rem',
      color: '#666',
      textAlign: 'center'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '600',
      color: '#333',
      fontSize: '0.95rem'
    },
    required: {
      color: '#e74c3c'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.3s ease',
      outline: 'none'
    },
    inputFocus: {
      borderColor: '#667eea'
    },
    select: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      backgroundColor: 'white',
      cursor: 'pointer'
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      minHeight: '100px',
      resize: 'vertical'
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      marginBottom: '1rem'
    },
    checkboxInput: {
      width: '18px',
      height: '18px',
      cursor: 'pointer'
    },
    checkboxLabel: {
      cursor: 'pointer',
      fontSize: '0.95rem'
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 2rem',
      borderTop: '1px solid #e1e5e9',
      background: '#f8f9fa'
    },
    button: {
      padding: '12px 24px',
      borderRadius: '25px',
      border: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    primaryBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
    },
    secondaryBtn: {
      background: 'transparent',
      color: '#667eea',
      border: '2px solid #667eea'
    },
    summary: {
      background: 'rgba(102, 126, 234, 0.1)',
      padding: '1.5rem',
      borderRadius: '12px',
      marginBottom: '1.5rem'
    },
    summaryTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      marginBottom: '1rem',
      color: '#333'
    },
    summaryItem: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '0.8rem',
      color: '#555'
    },
    total: {
      borderTop: '2px solid #667eea',
      paddingTop: '1rem',
      marginTop: '1rem',
      fontSize: '1.1rem',
      fontWeight: '700',
      color: '#333'
    }
  };

  const steps = [
    { number: 1, label: 'Personal Info' },
    { number: 2, label: 'Trip Details' },
    { number: 3, label: 'Preferences' },
    { number: 4, label: 'Review' }
  ];

  const destinations = [
    'Kashmir', 'Rajasthan', 'Goa', 'Kerala', 'Ladakh', 'Himachal Pradesh',
    'Dubai', 'Thailand', 'Bali', 'Singapore', 'Europe', 'Maldives', 'Other'
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateTotal = () => {
    const basePrice = 15000; // Base package price
    const pricePerPerson = basePrice * formData.travelers;
    const accommodationMultiplier = {
      '3-star': 1,
      '4-star': 1.3,
      '5-star': 1.6,
      'luxury': 2
    };
    return Math.round(pricePerPerson * accommodationMultiplier[formData.accommodation]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create booking summary
    const bookingData = {
      ...formData,
      totalAmount: calculateTotal(),
      bookingDate: new Date().toISOString(),
      bookingId: 'TW' + Date.now(),
      status: 'pending'
    };

    console.log('Booking Data:', bookingData);
    
    // Here you would typically send data to your backend
    alert(`🎉 Booking Request Submitted Successfully! 
    
📋 Booking ID: ${bookingData.bookingId}
👤 Name: ${formData.fullName}
📍 Destination: ${formData.destination}
👥 Travelers: ${formData.travelers}
💰 Total Amount: ₹${calculateTotal().toLocaleString()}
    
📧 Confirmation email will be sent to ${formData.email}
📞 Our team will contact you within 2 hours on ${formData.phone}
    
Thank you for choosing TravelWise! 🚀`);
    
    // Reset form and close modal
    setFormData({
      fullName: '', email: '', phone: '', alternatePhone: '',
      destination: packageData.name || '', packageType: packageData.category || '',
      startDate: '', endDate: '', travelers: 1, rooms: 1,
      accommodation: '3-star', mealPlan: 'breakfast-dinner', transport: 'ac-bus',
      specialRequests: '', emergencyContact: '', previousTravel: false, newsletter: true
    });
    setCurrentStep(1);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div style={modalStyles.overlay} onClick={handleOverlayClick}>
      <div style={modalStyles.modal}>
        {/* Header */}
        <div style={modalStyles.header}>
          <button 
            style={modalStyles.closeBtn} 
            onClick={onClose}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
          >
            ×
          </button>
          <h2 style={modalStyles.title}>Book Your Trip</h2>
          <p style={modalStyles.subtitle}>
            {packageData.name ? `Booking: ${packageData.name}` : 'Create your perfect travel experience'}
          </p>
        </div>

        {/* Content */}
        <div style={modalStyles.content}>
          {/* Progress Bar */}
          <div style={modalStyles.progressBar}>
            {steps.map(step => (
              <div key={step.number} style={modalStyles.step}>
                <div style={{
                  ...modalStyles.stepNumber,
                  ...(currentStep >= step.number ? modalStyles.stepActive : modalStyles.stepInactive)
                }}>
                  {step.number}
                </div>
                <span style={modalStyles.stepLabel}>{step.label}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div>
                <h3 style={{marginBottom: '1.5rem', color: '#333'}}>Personal Information</h3>
                
                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>
                    Full Name <span style={modalStyles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    style={modalStyles.input}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div style={modalStyles.formRow}>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>
                      Email Address <span style={modalStyles.required}>*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={modalStyles.input}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>
                      Phone Number <span style={modalStyles.required}>*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      style={modalStyles.input}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div style={modalStyles.formRow}>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>Alternate Phone</label>
                    <input
                      type="tel"
                      name="alternatePhone"
                      value={formData.alternatePhone}
                      onChange={handleInputChange}
                      style={modalStyles.input}
                      placeholder="Alternate contact (optional)"
                    />
                  </div>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>Emergency Contact</label>
                    <input
                      type="tel"
                      name="emergencyContact"
                      value={formData.emergencyContact}
                      onChange={handleInputChange}
                      style={modalStyles.input}
                      placeholder="Emergency contact number"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Trip Details */}
            {currentStep === 2 && (
              <div>
                <h3 style={{marginBottom: '1.5rem', color: '#333'}}>Trip Details</h3>
                
                <div style={modalStyles.formRow}>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>
                      Destination <span style={modalStyles.required}>*</span>
                    </label>
                    <select
                      name="destination"
                      value={formData.destination}
                      onChange={handleInputChange}
                      style={modalStyles.select}
                      required
                    >
                      <option value="">Select Destination</option>
                      {destinations.map(dest => (
                        <option key={dest} value={dest}>{dest}</option>
                      ))}
                    </select>
                  </div>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>Package Type</label>
                    <select
                      name="packageType"
                      value={formData.packageType}
                      onChange={handleInputChange}
                      style={modalStyles.select}
                    >
                      <option value="">Select Package Type</option>
                      <option value="Group Tour">Group Tour</option>
                      <option value="Private Tour">Private Tour</option>
                      <option value="Luxury Tour">Luxury Tour</option>
                      <option value="Adventure Tour">Adventure Tour</option>
                      <option value="Honeymoon Package">Honeymoon Package</option>
                      <option value="Family Package">Family Package</option>
                    </select>
                  </div>
                </div>

                <div style={modalStyles.formRow}>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>
                      Start Date <span style={modalStyles.required}>*</span>
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      style={modalStyles.input}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>
                      End Date <span style={modalStyles.required}>*</span>
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      style={modalStyles.input}
                      min={formData.startDate || new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                </div>

                <div style={modalStyles.formRow}>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>
                      Number of Travelers <span style={modalStyles.required}>*</span>
                    </label>
                    <select
                      name="travelers"
                      value={formData.travelers}
                      onChange={handleInputChange}
                      style={modalStyles.select}
                      required
                    >
                      {Array.from({length: 10}, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Person' : 'People'}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>Number of Rooms</label>
                    <select
                      name="rooms"
                      value={formData.rooms}
                      onChange={handleInputChange}
                      style={modalStyles.select}
                    >
                      {Array.from({length: 5}, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Room' : 'Rooms'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {currentStep === 3 && (
              <div>
                <h3 style={{marginBottom: '1.5rem', color: '#333'}}>Travel Preferences</h3>
                
                <div style={modalStyles.formRow}>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>Accommodation Type</label>
                    <select
                      name="accommodation"
                      value={formData.accommodation}
                      onChange={handleInputChange}
                      style={modalStyles.select}
                    >
                      <option value="3-star">3 Star Hotels</option>
                      <option value="4-star">4 Star Hotels</option>
                      <option value="5-star">5 Star Hotels</option>
                      <option value="luxury">Luxury Resorts</option>
                    </select>
                  </div>
                  <div style={modalStyles.formGroup}>
                    <label style={modalStyles.label}>Meal Plan</label>
                    <select
                      name="mealPlan"
                      value={formData.mealPlan}
                      onChange={handleInputChange}
                      style={modalStyles.select}
                    >
                      <option value="breakfast">Breakfast Only</option>
                      <option value="breakfast-dinner">Breakfast + Dinner</option>
                      <option value="all-meals">All Meals</option>
                      <option value="no-meals">No Meals</option>
                    </select>
                  </div>
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Transportation</label>
                  <select
                    name="transport"
                    value={formData.transport}
                    onChange={handleInputChange}
                    style={modalStyles.select}
                  >
                    <option value="ac-bus">AC Bus</option>
                    <option value="luxury-bus">Luxury Bus</option>
                    <option value="private-cab">Private Cab</option>
                    <option value="train">Train</option>
                    <option value="flight">Flight</option>
                  </select>
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Special Requests</label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    style={modalStyles.textarea}
                    placeholder="Any special requirements, dietary restrictions, accessibility needs, celebration occasions, etc."
                  />
                </div>

                <div style={modalStyles.checkbox}>
                  <input
                    type="checkbox"
                    name="previousTravel"
                    checked={formData.previousTravel}
                    onChange={handleInputChange}
                    style={modalStyles.checkboxInput}
                  />
                  <label style={modalStyles.checkboxLabel}>
                    I have traveled with TravelWise before
                  </label>
                </div>

                <div style={modalStyles.checkbox}>
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleInputChange}
                    style={modalStyles.checkboxInput}
                  />
                  <label style={modalStyles.checkboxLabel}>
                    Subscribe to newsletter for travel updates and offers
                  </label>
                </div>
              </div>
            )}

            {/* Step 4: Review & Confirm */}
            {currentStep === 4 && (
              <div>
                <h3 style={{marginBottom: '1.5rem', color: '#333'}}>Review Your Booking</h3>
                
                <div style={modalStyles.summary}>
                  <h4 style={modalStyles.summaryTitle}>Booking Summary</h4>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Name:</strong></span>
                    <span>{formData.fullName}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Email:</strong></span>
                    <span>{formData.email}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Phone:</strong></span>
                    <span>{formData.phone}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Destination:</strong></span>
                    <span>{formData.destination}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Travel Dates:</strong></span>
                    <span>{formData.startDate} to {formData.endDate}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Travelers:</strong></span>
                    <span>{formData.travelers} {formData.travelers === 1 ? 'Person' : 'People'}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Rooms:</strong></span>
                    <span>{formData.rooms} {formData.rooms === 1 ? 'Room' : 'Rooms'}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Accommodation:</strong></span>
                    <span>{formData.accommodation.charAt(0).toUpperCase() + formData.accommodation.slice(1)} Hotels</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Meals:</strong></span>
                    <span>{formData.mealPlan.replace('-', ' + ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                  </div>
                  
                  <div style={modalStyles.summaryItem}>
                    <span><strong>Transport:</strong></span>
                    <span>{formData.transport.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                  </div>
                  
                  {formData.specialRequests && (
                    <div style={{...modalStyles.summaryItem, flexDirection: 'column', alignItems: 'flex-start'}}>
                      <span><strong>Special Requests:</strong></span>
                      <span style={{marginTop: '0.5rem', fontSize: '0.9rem'}}>{formData.specialRequests}</span>
                    </div>
                  )}
                  
                  <div style={modalStyles.total}>
                    <div style={modalStyles.summaryItem}>
                      <span><strong>Estimated Total:</strong></span>
                      <span><strong>₹{calculateTotal().toLocaleString()}</strong></span>
                    </div>
                    <div style={{fontSize: '0.85rem', color: '#666', marginTop: '0.5rem', textAlign: 'center'}}>
                      *Final price may vary based on availability and season
                    </div>
                  </div>
                </div>

                <div style={{
                  background: '#fff3cd',
                  border: '1px solid #ffeaa7',
                  borderRadius: '8px',
                  padding: '1rem',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  color: '#856404'
                }}>
                  <strong>📋 Next Steps:</strong><br />
                  • We'll confirm availability within 2 hours<br />
                  • 25% advance payment required to confirm booking<br />
                  • Full itinerary will be shared via email<br />
                  • 24/7 customer support during your trip
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Footer Buttons */}
        <div style={modalStyles.buttonGroup}>
          <div>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                style={{...modalStyles.button, ...modalStyles.secondaryBtn}}
              >
                ← Previous
              </button>
            )}
          </div>
          
          <div>
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                style={{...modalStyles.button, ...modalStyles.primaryBtn}}
                disabled={currentStep === 1 && (!formData.fullName || !formData.email || !formData.phone)}
              >
                Next Step →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                style={{...modalStyles.button, ...modalStyles.primaryBtn}}
              >
                🎉 Confirm Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
