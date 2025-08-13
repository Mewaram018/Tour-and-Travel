import React, { useState } from 'react';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqStyles = {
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
    faqItem: {
      background: 'white',
      marginBottom: '1rem',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
    },
    faqQuestion: {
      width: '100%',
      padding: '1.5rem',
      background: 'white',
      border: 'none',
      textAlign: 'left',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: '#333'
    },
    faqAnswer: {
      padding: '0 1.5rem 1.5rem',
      color: '#666',
      lineHeight: '1.6',
      fontSize: '1rem'
    },
    faqIcon: {
      fontSize: '1.2rem',
      transition: 'transform 0.3s ease'
    }
  };

  const faqs = [
    {
      question: "How do I book a tour package?",
      answer: "You can book a tour package through our website, call us directly, or visit our office. We require a 25% advance payment to confirm your booking."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Cancellations made 30+ days before departure: 10% charges. 15-29 days: 25% charges. 7-14 days: 50% charges. Less than 7 days: 100% charges."
    },
    {
      question: "Do you provide travel insurance?",
      answer: "Yes, we offer comprehensive travel insurance covering medical emergencies, trip cancellation, and baggage loss. It's optional but highly recommended."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit/debit cards, bank transfers, UPI, and digital wallets. EMI options are available for packages above ₹50,000."
    },
    {
      question: "Are meals included in the packages?",
      answer: "Most of our packages include breakfast and dinner. Lunch is included in full-board packages. Specific meal inclusions are mentioned in each package details."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div style={faqStyles.container}>
      <header style={faqStyles.header}>
        <h1 style={faqStyles.title}>Frequently Asked Questions</h1>
        <p style={faqStyles.subtitle}>Find answers to common questions about our services</p>
      </header>

      <div style={faqStyles.content}>
        {faqs.map((faq, index) => (
          <div key={index} style={faqStyles.faqItem}>
            <button
              style={faqStyles.faqQuestion}
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              <span style={{
                ...faqStyles.faqIcon,
                transform: openFAQ === index ? 'rotate(45deg)' : 'rotate(0deg)'
              }}>
                +
              </span>
            </button>
            {openFAQ === index && (
              <div style={faqStyles.faqAnswer}>
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
