import React, { useState, useRef, forwardRef } from 'react';

const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} style={{ marginBottom: '14px' }} />
));

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email'
  });

  const nameInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Salamat, ${formData.name}! Your ${formData.inquiryType} message was sent.`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        margin: '1rem auto',
        maxWidth: '540px',
        background: '#111111',
        padding: '2rem',
        border: '1px solid #333',
        borderLeft: '3px solid #8b0000',
        borderRadius: '4px'
      }}
    >
      <h3 style={{ color: '#ffffff', marginBottom: '0.5rem', fontSize: '1.4rem' }}>
        Connect with Me
      </h3>
      <p style={{ color: '#999', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
        Makati / Taguig / Hybrid
      </p>

      <button
        type="button"
        onClick={() => nameInputRef.current.focus()}
        style={{ marginBottom: '14px', fontSize: '0.8rem', padding: '7px 14px' }}
      >
        Focus Name Input
      </button>

      <CustomInput
        ref={nameInputRef}
        type="text"
        name="name"
        placeholder="Recruiter / Classmate Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '0.9rem' }}>
        Purpose:
      </label>
      <select
        name="inquiryType"
        value={formData.inquiryType}
        onChange={handleChange}
        style={{ marginBottom: '14px' }}
      >
        <option value="Internship">OJT / Internship Opportunity</option>
        <option value="Collab">APC Hackathon / Org Collab</option>
        <option value="Freelance">Freelance Web Project</option>
      </select>

      <div style={{ margin: '10px 0 14px 0', color: '#ccc', fontSize: '0.9rem' }}>
        <span>Preferred Reply: </span>
        <label style={{ marginLeft: '10px', cursor: 'pointer' }}>
          <input
            type="radio"
            name="contactMethod"
            value="Email"
            checked={formData.contactMethod === 'Email'}
            onChange={handleChange}
          /> Email
        </label>
        <label style={{ marginLeft: '14px', cursor: 'pointer' }}>
          <input
            type="radio"
            name="contactMethod"
            value="LinkedIn"
            checked={formData.contactMethod === 'LinkedIn'}
            onChange={handleChange}
          /> LinkedIn
        </label>
      </div>

      <textarea
        name="message"
        rows="4"
        placeholder="Write your message here..."
        value={formData.message}
        onChange={handleChange}
        style={{ marginBottom: '14px' }}
      />

      <div style={{ marginBottom: '1.25rem', color: '#ccc', fontSize: '0.9rem' }}>
        <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          Send me a copy of your APC Resume (PDF)
        </label>
      </div>

      <button type="submit" style={{ width: '100%' }}>Send Message</button>
    </form>
  );
};

export default ContactForm;
