
'use client';

import { useState } from 'react';

export default function ApplicationForm({ jobId, jobTitle }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    jobId: jobId
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch(`/api/jobs/${jobId}/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      
      if (response.ok) {
        setSubmitMessage('🎉 Application submitted successfully! We will be in touch soon.');
        setMessageType('success');
        setFormData({ name: '', email: '', location: '', jobId: jobId });
      } else {
        setSubmitMessage(`❌ Error: ${result.error || 'Failed to submit application'}`);
        setMessageType('error');
      }
    } catch (error) {
      setSubmitMessage('❌ Error: Failed to submit application. Please try again.');
      setMessageType('error');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className={isSubmitting ? 'loading' : ''}>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your.email@example.com"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="City, State/Country"
            disabled={isSubmitting}
          />
        </div>

        <button 
          type="submit" 
          className="btn" 
          disabled={isSubmitting}
          style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}
        >
          {isSubmitting ? '⏳ Submitting Application...' : `🚀 Apply for ${jobTitle}`}
        </button>
      </form>

      {submitMessage && (
        <div className={`message ${messageType}`} style={{ marginTop: '1rem' }}>
          {submitMessage}
        </div>
      )}
    </div>
  );
}
