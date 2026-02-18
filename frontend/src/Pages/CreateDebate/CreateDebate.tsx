import React, { useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import './CreateDebate.css';

interface FormData {
  // Personal Information
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  
  // Location
  country: string;
  state: string;
  city: string;
  
  // Debate Preferences
  debateMode: string;
  debateType: string;
  preferredTopics: string[];
  skillLevel: string;
  
  // Availability
  preferredDays: string[];
  preferredTimeSlot: string;
  timezone: string;
  
  // Additional Info
  experience: string;
  motivation: string;
  howDidYouHear: string;
  
  // Terms
  agreeToTerms: boolean;
  subscribeNewsletter: boolean;
}

const DebateForm: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    country: '',
    state: '',
    city: '',
    debateMode: '',
    debateType: '',
    preferredTopics: [],
    skillLevel: '',
    preferredDays: [],
    preferredTimeSlot: '',
    timezone: '',
    experience: '',
    motivation: '',
    howDidYouHear: '',
    agreeToTerms: false,
    subscribeNewsletter: false
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Options data
  const countries = ['India', 'USA', 'UK', 'Canada', 'Australia', 'Singapore', 'Japan', 'Germany', 'France', 'Other'];
  const genders = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
  const debateModes = ['Duel of Minds (1v1)', 'Oracle Challenge (1vAI)', 'Trinity Clash (3v3)'];
  const debateTypes = ['Analytical Scholar', 'Dynamic Navigator'];
  const topics = [
    'Technology & The Future',
    'Ethics',
    'Philosophy',
    'Psychology',
    'Politics',
    'Economics',
    'Science',
    'Culture & Society',
    'Environment',
    'Education',
    'Miscellaneous'
  ];
  const skillLevels = [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Senior',
    'Senior Pro',
    'Senior Pro Max',
    'Ultra Senior Pro Max'
  ];
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const timeSlots = [
    'Morning (6am - 12pm)',
    'Afternoon (12pm - 6pm)',
    'Evening (6pm - 10pm)',
    'Night (10pm - 2am)'
  ];
  const timezones = [
    'UTC-12:00',
    'UTC-11:00',
    'UTC-10:00',
    'UTC-09:00',
    'UTC-08:00 (PST)',
    'UTC-07:00 (MST)',
    'UTC-06:00 (CST)',
    'UTC-05:00 (EST)',
    'UTC-04:00',
    'UTC-03:00',
    'UTC-02:00',
    'UTC-01:00',
    'UTC+00:00 (GMT)',
    'UTC+01:00',
    'UTC+02:00',
    'UTC+03:00',
    'UTC+04:00',
    'UTC+05:00',
    'UTC+05:30 (IST)',
    'UTC+06:00',
    'UTC+07:00',
    'UTC+08:00',
    'UTC+09:00 (JST)',
    'UTC+10:00',
    'UTC+11:00',
    'UTC+12:00'
  ];
  const hearAboutUs = [
    'Social Media',
    'Friend Referral',
    'Search Engine',
    'Online Advertisement',
    'Blog/Article',
    'Email Newsletter',
    'YouTube',
    'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: checkbox.checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleMultiSelect = (name: string, value: string) => {
    setFormData(prev => {
      const currentArray = prev[name as keyof FormData] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      
      return {
        ...prev,
        [name]: newArray
      };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    // Required field validation
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.debateMode) newErrors.debateMode = 'Debate mode is required';
    if (!formData.debateType) newErrors.debateType = 'Debate type is required';
    if (formData.preferredTopics.length === 0) newErrors.preferredTopics = 'Select at least one topic';
    if (!formData.skillLevel) newErrors.skillLevel = 'Skill level is required';
    if (formData.preferredDays.length === 0) newErrors.preferredDays = 'Select at least one day';
    if (!formData.preferredTimeSlot) newErrors.preferredTimeSlot = 'Preferred time slot is required';
    if (!formData.timezone) newErrors.timezone = 'Timezone is required';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      const element = document.getElementsByName(firstError)[0];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Replace with your n8n webhook URL
      const n8nWebhookUrl = 'YOUR_N8N_WEBHOOK_URL_HERE';
      
      const response = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
          userAgent: navigator.userAgent,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          dateOfBirth: '',
          gender: '',
          country: '',
          state: '',
          city: '',
          debateMode: '',
          debateType: '',
          preferredTopics: [],
          skillLevel: '',
          preferredDays: [],
          preferredTimeSlot: '',
          timezone: '',
          experience: '',
          motivation: '',
          howDidYouHear: '',
          agreeToTerms: false,
          subscribeNewsletter: false
        });
        
        // Scroll to success message
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        alert('Failed to submit form. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="debate-form-container">
      {/* Navigation */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Background */}
      <div className="form-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Main Content */}
      <div className="form-content">
        {/* Header */}
        <div className="form-header-section">
          <h1 className="form-main-title">Join the Debate Arena</h1>
          <p className="form-main-subtitle">Fill out the form below to start your intellectual journey</p>
        </div>

        {/* Success Message */}
        {submitSuccess && (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2 className="success-title">Registration Successful!</h2>
            <p className="success-text">
              Thank you for registering. We'll contact you shortly with next steps.
            </p>
            <button 
              className="success-button"
              onClick={() => setSubmitSuccess(false)}
            >
              Register Another
            </button>
          </div>
        )}

        {/* Form */}
        <form className="debate-form" onSubmit={handleSubmit}>
          {/* Personal Information Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">👤</div>
              <h2 className="section-title">Personal Information</h2>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label className="field-label">
                  Full Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`field-input ${errors.fullName ? 'error' : ''}`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`field-input ${errors.email ? 'error' : ''}`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`field-input ${errors.phone ? 'error' : ''}`}
                  placeholder="+1 (234) 567-8900"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Date of Birth <span className="required">*</span>
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className={`field-input ${errors.dateOfBirth ? 'error' : ''}`}
                />
                {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
              </div>

              <div className="form-field field-full">
                <label className="field-label">
                  Gender <span className="required">*</span>
                </label>
                <div className="radio-group">
                  {genders.map(gender => (
                    <label key={gender} className="radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value={gender}
                        checked={formData.gender === gender}
                        onChange={handleInputChange}
                        className="radio-input"
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-text">{gender}</span>
                    </label>
                  ))}
                </div>
                {errors.gender && <span className="error-message">{errors.gender}</span>}
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">📍</div>
              <h2 className="section-title">Location</h2>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label className="field-label">
                  Country <span className="required">*</span>
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className={`field-select ${errors.country ? 'error' : ''}`}
                >
                  <option value="">Select country</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
                {errors.country && <span className="error-message">{errors.country}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  State/Province <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className={`field-input ${errors.state ? 'error' : ''}`}
                  placeholder="Enter your state"
                />
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  City <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`field-input ${errors.city ? 'error' : ''}`}
                  placeholder="Enter your city"
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
            </div>
          </div>

          {/* Debate Preferences Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">🎯</div>
              <h2 className="section-title">Debate Preferences</h2>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label className="field-label">
                  Debate Mode <span className="required">*</span>
                </label>
                <select
                  name="debateMode"
                  value={formData.debateMode}
                  onChange={handleInputChange}
                  className={`field-select ${errors.debateMode ? 'error' : ''}`}
                >
                  <option value="">Select debate mode</option>
                  {debateModes.map(mode => (
                    <option key={mode} value={mode}>{mode}</option>
                  ))}
                </select>
                {errors.debateMode && <span className="error-message">{errors.debateMode}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Debate Type <span className="required">*</span>
                </label>
                <select
                  name="debateType"
                  value={formData.debateType}
                  onChange={handleInputChange}
                  className={`field-select ${errors.debateType ? 'error' : ''}`}
                >
                  <option value="">Select debate type</option>
                  {debateTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.debateType && <span className="error-message">{errors.debateType}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Skill Level <span className="required">*</span>
                </label>
                <select
                  name="skillLevel"
                  value={formData.skillLevel}
                  onChange={handleInputChange}
                  className={`field-select ${errors.skillLevel ? 'error' : ''}`}
                >
                  <option value="">Select skill level</option>
                  {skillLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
                {errors.skillLevel && <span className="error-message">{errors.skillLevel}</span>}
              </div>

              <div className="form-field field-full">
                <label className="field-label">
                  Preferred Topics <span className="required">*</span> (Select all that apply)
                </label>
                <div className="checkbox-grid">
                  {topics.map(topic => (
                    <label key={topic} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.preferredTopics.includes(topic)}
                        onChange={() => handleMultiSelect('preferredTopics', topic)}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom"></span>
                      <span className="checkbox-text">{topic}</span>
                    </label>
                  ))}
                </div>
                {errors.preferredTopics && <span className="error-message">{errors.preferredTopics}</span>}
              </div>
            </div>
          </div>

          {/* Availability Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">📅</div>
              <h2 className="section-title">Availability</h2>
            </div>

            <div className="form-grid">
              <div className="form-field field-full">
                <label className="field-label">
                  Preferred Days <span className="required">*</span> (Select all that apply)
                </label>
                <div className="checkbox-grid">
                  {daysOfWeek.map(day => (
                    <label key={day} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.preferredDays.includes(day)}
                        onChange={() => handleMultiSelect('preferredDays', day)}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom"></span>
                      <span className="checkbox-text">{day}</span>
                    </label>
                  ))}
                </div>
                {errors.preferredDays && <span className="error-message">{errors.preferredDays}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Preferred Time Slot <span className="required">*</span>
                </label>
                <select
                  name="preferredTimeSlot"
                  value={formData.preferredTimeSlot}
                  onChange={handleInputChange}
                  className={`field-select ${errors.preferredTimeSlot ? 'error' : ''}`}
                >
                  <option value="">Select time slot</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.preferredTimeSlot && <span className="error-message">{errors.preferredTimeSlot}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">
                  Timezone <span className="required">*</span>
                </label>
                <select
                  name="timezone"
                  value={formData.timezone}
                  onChange={handleInputChange}
                  className={`field-select ${errors.timezone ? 'error' : ''}`}
                >
                  <option value="">Select timezone</option>
                  {timezones.map(tz => (
                    <option key={tz} value={tz}>{tz}</option>
                  ))}
                </select>
                {errors.timezone && <span className="error-message">{errors.timezone}</span>}
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">💭</div>
              <h2 className="section-title">Additional Information</h2>
            </div>

            <div className="form-grid">
              <div className="form-field field-full">
                <label className="field-label">
                  Previous Debate Experience (Optional)
                </label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="field-textarea"
                  placeholder="Tell us about your debate experience..."
                  rows={4}
                />
              </div>

              <div className="form-field field-full">
                <label className="field-label">
                  What motivates you to debate? (Optional)
                </label>
                <textarea
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  className="field-textarea"
                  placeholder="Share your motivation..."
                  rows={4}
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  How did you hear about us? (Optional)
                </label>
                <select
                  name="howDidYouHear"
                  value={formData.howDidYouHear}
                  onChange={handleInputChange}
                  className="field-select"
                >
                  <option value="">Select an option</option>
                  {hearAboutUs.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Terms and Submit Section */}
          <div className="form-section">
            <div className="terms-section">
              <label className="checkbox-label terms-label">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">
                  I agree to the <a href="/terms" className="terms-link">Terms and Conditions</a> and <a href="/privacy" className="terms-link">Privacy Policy</a> <span className="required">*</span>
                </span>
              </label>
              {errors.agreeToTerms && <span className="error-message">{errors.agreeToTerms}</span>}

              <label className="checkbox-label terms-label">
                <input
                  type="checkbox"
                  name="subscribeNewsletter"
                  checked={formData.subscribeNewsletter}
                  onChange={handleInputChange}
                  className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">
                  Subscribe to our newsletter for debate tips and updates
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="button-spinner"></span>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Registration</span>
                  <svg className="button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DebateForm;