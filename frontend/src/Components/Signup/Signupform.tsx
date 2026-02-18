import React, { useState } from 'react';
import './Signupcanvas.css';
import { Link } from 'react-router-dom';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    age: '',
    phone: '',
    gender: 'male',
    Role: 'Admin',
    city: '',
    state: '',
    country: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e:any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your submission logic here
  };

  return (
    <div className="signup-container">
      {/* 3D Background - Journey from Dark to Light */}
      <div className="background-wrapper">
        {/* Animated stars/knowledge particles */}
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
        
        {/* 3D Path elements */}
        <div className="path-container">
          <div className="path-segment dark-path"></div>
          <div className="path-segment transition-path"></div>
          <div className="path-segment light-path"></div>
        </div>

        {/* Floating knowledge symbols */}
        <div className="knowledge-orbs">
          <div className="orb" id="orb-1">π</div>
          <div className="orb" id="orb-2">∞</div>
          <div className="orb" id="orb-3">Σ</div>
          <div className="orb" id="orb-4">∆</div>
          <div className="orb" id="orb-5">Ω</div>
        </div>
      </div>

      {/* Signup Form */}
      <div className="form-wrapper">
        <div className="form-card">
          <div className="form-header">
            <h1 className="form-title">Begin Your Journey</h1>
            <p className="form-subtitle">From darkness to enlightenment</p>
          </div>

          <div className="form-fields">
            <div className="input-group">
              <label className="input-label">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
                placeholder="Choose your identity"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Your full name"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="your@email.com"
              />
            </div>

            <div className="input-row">
              <div className="input-group">
                <label className="input-label">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="input-field"
                  id='age'
                  placeholder="Age"
                />
              </div>

              <div className="input-group">
                <label className="input-label">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="input-field select-field"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
             <div className="input-group">
                <label className="input-label">Role</label>
                <select
                  name="Role"
                  value={formData.Role}
                  onChange={handleChange}
                  className="input-field select-field"
                >
                  <option value="male">Admin</option>
                  <option value="female">User</option>
                  <option value="other">Captain</option>
                </select>
              </div>
           
            <div className="input-group">
              <label className="input-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input-field"
                placeholder="+91 "
              />
            </div>

            <div className="input-group">
              <label className="input-label">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="input-field"
                placeholder="Your city"
              />
            </div>

            <div className="input-row">
              <div className="input-group">
                <label className="input-label">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="input-field"
                  id='state'
                  placeholder="State"
                />
              </div>

              <div className="input-group">
                <label className="input-label">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="input-field"
                  id='country'
                  placeholder="Country"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="Create a strong password"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="input-field"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            id="submit-button"
          >
            Embark on Your Journey
          </button>

          <p id="signin-link">
            Already enlightened? <Link to='/login' id="link">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}