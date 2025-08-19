
'use client';

import { useState } from 'react';

export default function ApplicationForm({ jobId, jobTitle }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    phone: '',
    experience: '',
    coverLetter: '',
    linkedin: '',
    jobId: jobId
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.experience.trim()) newErrors.experience = 'Experience is required';
    if (!formData.coverLetter.trim()) newErrors.coverLetter = 'Cover letter is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setSubmitMessage('❌ Please fix the errors below');
      setMessageType('error');
      return;
    }
    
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
        setFormData({ 
          name: '', 
          email: '', 
          location: '', 
          phone: '',
          experience: '',
          coverLetter: '',
          linkedin: '',
          jobId: jobId 
        });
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
    <div className="application-form">
      <div className="form-header">
        <h2>📝 Application Form</h2>
        <p>Fill out the form below to apply for <strong>{jobTitle}</strong></p>
      </div>

      <form onSubmit={handleSubmit} className={isSubmitting ? 'loading' : ''}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">👤 Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              disabled={isSubmitting}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">📧 Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              disabled={isSubmitting}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">📱 Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
              disabled={isSubmitting}
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="location">📍 Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="City, State/Country"
              disabled={isSubmitting}
              className={errors.location ? 'error' : ''}
            />
            {errors.location && <span className="error-text">{errors.location}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="linkedin">🔗 LinkedIn Profile (Optional)</label>
          <input
            type="url"
            id="linkedin"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleChange}
            placeholder="https://linkedin.com/in/yourprofile"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="experience">💼 Years of Experience *</label>
          <select
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.experience ? 'error' : ''}
          >
            <option value="">Select your experience level</option>
            <option value="0-1">0-1 years (Entry Level)</option>
            <option value="2-3">2-3 years (Junior)</option>
            <option value="4-5">4-5 years (Mid-Level)</option>
            <option value="6-8">6-8 years (Senior)</option>
            <option value="9+">9+ years (Expert)</option>
          </select>
          {errors.experience && <span className="error-text">{errors.experience}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="coverLetter">📄 Cover Letter *</label>
          <textarea
            id="coverLetter"
            name="coverLetter"
            value={formData.coverLetter}
            onChange={handleChange}
            placeholder="Tell us why you're interested in this position and what makes you a great fit..."
            disabled={isSubmitting}
            rows="6"
            className={errors.coverLetter ? 'error' : ''}
          />
          {errors.coverLetter && <span className="error-text">{errors.coverLetter}</span>}
          <small className="char-count">{formData.coverLetter.length}/500 characters</small>
        </div>

        <button 
          type="submit" 
          className="btn apply-btn" 
          disabled={isSubmitting}
        >
          {isSubmitting ? '⏳ Submitting Application...' : `🚀 Apply for ${jobTitle}`}
        </button>
      </form>

      {submitMessage && (
        <div className={`message ${messageType}`}>
          {submitMessage}
        </div>
      )}
    </div>
  );
}
