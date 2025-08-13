import React, { useState } from 'react';

const Booking = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: '',
    packageType: '',
    startDate: '',
    endDate: '',
    travelers: 1,
    accommodation: '',
    specialRequests: ''
  });

  const [currentStep, setCurrentStep] = useState(1);

  const bookingStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)'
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
      maxWidth: '800px',
      margin: '0 auto',
      padding: '4rem 20px'
    },
    progressBar: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '3rem',
      background: 'white',
      padding: '2rem',
      borderRadius: '15px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
    },
    step: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flex: 1
    },
    stepNumber: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '600',
      marginBottom: '0.5rem',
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
      fontSize: '0.9rem',
      color: '#666',
      textAlign: 'center'
    },
    form: {
      background: 'white',
      padding: '3rem',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    },
    formGroup: {
      marginBottom: '2rem'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '2rem'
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
    select: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      backgroundColor: 'white'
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
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '3rem'
    },
    button: {
      padding: '12px 30px',
      borderRadius: '25px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    primaryBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    secondaryBtn: {
      background: 'transparent',
      color: '#667eea',
      border: '2px solid #667eea'
    },
    summary: {
      background: 'rgba(102, 126, 234, 0.1)',
      padding: '2rem',
      borderRadius: '15px',
      marginBottom: '2rem'
    },
    summaryTitle: {
      fontSize: '1.3rem',
      fontWeight: '600',
      marginBottom: '1rem',
      color: '#333'
    },
    summaryItem: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '0.8rem',
      color: '#666'
    },
    total: {
      borderTop: '2px solid #667eea',
      paddingTop: '1rem',
      marginTop: '1rem',
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#333'
    }
  };

  const steps = [
    { number: 1, label: 'Personal Details' },
    { number: 2, label: 'Trip Details' },
    { number: 3, label: 'Review & Confirm' }
  ];

  const destinations = [
    'Kashmir', 'Rajasthan', 'Goa', 'Kerala', 'Ladakh', 'Himachal Pradesh',
    'Dubai', 'Thailand', 'Bali', 'Singapore', 'Europe', 'Maldives'
  ];

  const packageTypes = [
    'Group Tour', 'Private Tour', 'Luxury Tour', 'Adventure Tour', 'Honeymoon Package', 'Family Package'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Booking request submitted successfully!');
  };

  const calculateTotal = () => {
    // Simple calculation based on package type and travelers
    const basePrice = packageTypes.indexOf(formData.packageType) * 5000 + 15000;
    return basePrice * formData.travelers;
  };

  return (
    <div style={bookingStyles.container}>
      {/* Header */}
      <header style={bookingStyles.header}>
        <h1 style={bookingStyles.title}>Book Your Dream Trip</h1>
        <p style={bookingStyles.subtitle}>
          Fill in the details below and we'll create your perfect travel experience
        </p>
      </header>

      <div style={bookingStyles.content}>
        {/* Progress Bar */}
        <div style={bookingStyles.progressBar}>
          {steps.map(step => (
            <div key={step.number} style={bookingStyles.step}>
              <div style={{
                ...bookingStyles.stepNumber,
                ...(currentStep >= step.number ? bookingStyles.stepActive : bookingStyles.stepInactive)
              }}>
                {step.number}
              </div>
              <span style={bookingStyles.stepLabel}>{step.label}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={bookingStyles.form}>
          {/* Step 1: Personal Details */}
          {currentStep === 1 && (
            <>
              <h2>Personal Information</h2>
              <div style={bookingStyles.formRow}>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    style={bookingStyles.input}
                    required
                  />
                </div>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={bookingStyles.input}
                    required
                  />
                </div>
              </div>
              <div style={bookingStyles.formGroup}>
                <label style={bookingStyles.label}>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={bookingStyles.input}
                  required
                />
              </div>
            </>
          )}

          {/* Step 2: Trip Details */}
          {currentStep === 2 && (
            <>
              <h2>Trip Details</h2>
              <div style={bookingStyles.formRow}>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Destination *</label>
                  <select
                    name="destination"
                    value={formData.destination}
                    onChange={handleInputChange}
                    style={bookingStyles.select}
                    required
                  >
                    <option value="">Select Destination</option>
                    {destinations.map(dest => (
                      <option key={dest} value={dest}>{dest}</option>
                    ))}
                  </select>
                </div>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Package Type *</label>
                  <select
                    name="packageType"
                    value={formData.packageType}
                    onChange={handleInputChange}
                    style={bookingStyles.select}
                    required
                  >
                    <option value="">Select Package</option>
                    {packageTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={bookingStyles.formRow}>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    style={bookingStyles.input}
                    required
                  />
                </div>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>End Date *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    style={bookingStyles.input}
                    required
                  />
                </div>
              </div>
              <div style={bookingStyles.formRow}>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Number of Travelers *</label>
                  <select
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleInputChange}
                    style={bookingStyles.select}
                    required
                  >
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
                <div style={bookingStyles.formGroup}>
                  <label style={bookingStyles.label}>Accommodation Preference</label>
                  <select
                    name="accommodation"
                    value={formData.accommodation}
                    onChange={handleInputChange}
                    style={bookingStyles.select}
                  >
                    <option value="">Select Preference</option>
                    <option value="3-star">3 Star Hotels</option>
                    <option value="4-star">4 Star Hotels</option>
                    <option value="5-star">5 Star Hotels</option>
                    <option value="luxury">Luxury Resorts</option>
                  </select>
                </div>
              </div>
              <div style={bookingStyles.formGroup}>
                <label style={bookingStyles.label}>Special Requests</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  style={bookingStyles.textarea}
                  placeholder="Any special requirements or preferences..."
                />
              </div>
            </>
          )}

          {/* Step 3: Review & Confirm */}
          {currentStep === 3 && (
            <>
              <h2>Review Your Booking</h2>
              <div style={bookingStyles.summary}>
                <h3 style={bookingStyles.summaryTitle}>Booking Summary</h3>
                <div style={bookingStyles.summaryItem}>
                  <span>Name:</span>
                  <span>{formData.fullName}</span>
                </div>
                <div style={bookingStyles.summaryItem}>
                  <span>Destination:</span>
                  <span>{formData.destination}</span>
                </div>
                <div style={bookingStyles.summaryItem}>
                  <span>Package:</span>
                  <span>{formData.packageType}</span>
                </div>
                <div style={bookingStyles.summaryItem}>
                  <span>Travel Dates:</span>
                  <span>{formData.startDate} to {formData.endDate}</span>
                </div>
                <div style={bookingStyles.summaryItem}>
                  <span>Travelers:</span>
                  <span>{formData.travelers}</span>
                </div>
                <div style={bookingStyles.summaryItem}>
                  <span>Accommodation:</span>
                  <span>{formData.accommodation || 'Standard'}</span>
                </div>
                <div style={bookingStyles.total}>
                  <div style={bookingStyles.summaryItem}>
                    <span>Estimated Total:</span>
                    <span>₹{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Navigation Buttons */}
          <div style={bookingStyles.buttonGroup}>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                style={{...bookingStyles.button, ...bookingStyles.secondaryBtn}}
              >
                Previous
              </button>
            )}
            {currentStep < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                style={{...bookingStyles.button, ...bookingStyles.primaryBtn}}
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                style={{...bookingStyles.button, ...bookingStyles.primaryBtn}}
              >
                Confirm Booking
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;
