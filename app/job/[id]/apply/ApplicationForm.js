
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
        setSubmitMessage('Application submitted successfully!');
        setFormData({ name: '', email: '', location: '', jobId: jobId });
      } else {
        setSubmitMessage(`Error: ${result.error || 'Failed to submit application'}`);
      }
    } catch (error) {
      setSubmitMessage('Error: Failed to submit application');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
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
        />
      </div>

      <input type="hidden" name="jobId" value={jobId} />

      <button type="submit" className="btn" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Application'}
      </button>

      {submitMessage && (
        <p style={{ 
          marginTop: '16px', 
          color: submitMessage.includes('Error') ? '#dc3545' : '#28a745' 
        }}>
          {submitMessage}
        </p>
      )}
    </form>
  );
}
