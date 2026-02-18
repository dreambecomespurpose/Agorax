import React, { useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import './Home.css';

// If using React Router, uncomment:
// import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDoorOpening, setIsDoorOpening] = useState(false);
  
  // If using React Router, uncomment:
  // const navigate = useNavigate();

  const handleDoorClick = () => {
    setIsDoorOpening(true);
    setTimeout(() => {
      // Navigate to 'type' route
      // With React Router:
      // navigate('/type');
      
      // Or with window location:
      window.location.href = '/type';
    }, 2500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    console.log('User logged out');
  };

  return (
    <div className="homepage-container">
      {/* Navigation Bar */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Background with 3D Effects */}
      <div className="background-wrapper">
        {/* Animated stars */}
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
          <div className="orb" id="orb-6">φ</div>
          <div className="orb" id="orb-7">α</div>
          <div className="orb" id="orb-8">β</div>
        </div>
      </div>

      {/* Main Content - The Door */}
      <div className="main-content">
        <div className="door-section">
          <h1 className="main-title">Enter the Hall of Wisdom</h1>
          <p className="main-subtitle">Where ideas clash and truth emerges</p>

          {/* Full Width Grand Door */}
          <div 
            className={`door-container ${isDoorOpening ? 'opening' : ''}`}
            onClick={handleDoorClick}
          >
            {/* Ornate Door Frame */}
            <div className="door-frame">
              <div className="door-frame-top">
                <div className="frame-decoration frame-decoration-left"></div>
                <div className="frame-center-ornament">
                  <div className="center-symbol">⚡</div>
                </div>
                <div className="frame-decoration frame-decoration-right"></div>
              </div>
              <div className="door-frame-left">
                <div className="frame-pattern"></div>
              </div>
              <div className="door-frame-right">
                <div className="frame-pattern"></div>
              </div>
              <div className="door-frame-bottom"></div>
            </div>

            {/* Left Door Panel */}
            <div className="door-left-panel">
              <div className="door-panel-content">
                {/* Decorative Panels */}
                <div className="decorative-panel top-panel">
                  <div className="panel-border"></div>
                  <div className="panel-design">
                    <div className="design-line"></div>
                    <div className="design-line"></div>
                    <div className="design-circle"></div>
                  </div>
                </div>
                
                {/* Center Ornament */}
                <div className="door-ornament">
                  <div className="ornament-outer-ring"></div>
                  <div className="ornament-middle-ring"></div>
                  <div className="ornament-inner"></div>
                  <div className="ornament-center-dot"></div>
                </div>
                
                {/* Bottom Panel */}
                <div className="decorative-panel bottom-panel">
                  <div className="panel-border"></div>
                  <div className="panel-design">
                    <div className="design-circle"></div>
                    <div className="design-line"></div>
                    <div className="design-line"></div>
                  </div>
                </div>

                {/* Decorative Engravings */}
                <div className="door-engravings left-engravings">
                  <div className="engraving"></div>
                  <div className="engraving"></div>
                  <div className="engraving"></div>
                </div>
              </div>
            </div>

            {/* Right Door Panel */}
            <div className="door-right-panel">
              <div className="door-panel-content">
                {/* Decorative Panels */}
                <div className="decorative-panel top-panel">
                  <div className="panel-border"></div>
                  <div className="panel-design">
                    <div className="design-line"></div>
                    <div className="design-line"></div>
                    <div className="design-circle"></div>
                  </div>
                </div>
                
                {/* Center Ornament */}
                <div className="door-ornament">
                  <div className="ornament-outer-ring"></div>
                  <div className="ornament-middle-ring"></div>
                  <div className="ornament-inner"></div>
                  <div className="ornament-center-dot"></div>
                </div>
                
                {/* Bottom Panel */}
                <div className="decorative-panel bottom-panel">
                  <div className="panel-border"></div>
                  <div className="panel-design">
                    <div className="design-circle"></div>
                    <div className="design-line"></div>
                    <div className="design-line"></div>
                  </div>
                </div>

                {/* Decorative Engravings */}
                <div className="door-engravings right-engravings">
                  <div className="engraving"></div>
                  <div className="engraving"></div>
                  <div className="engraving"></div>
                </div>
              </div>
            </div>

            {/* Center Lock with Button */}
            <div className="door-lock-container">
              <div className="lock-ornament">
                <div className="lock-ring-outer"></div>
                <div className="lock-ring-middle"></div>
                <div className="lock-ring-inner"></div>
                <button 
                  className={`lock-button ${isDoorOpening ? 'unlocking' : ''}`}
                  onClick={handleDoorClick}
                  disabled={isDoorOpening}
                >
                  <div className="lock-icon">
                    {isDoorOpening ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    )}
                  </div>
                  <span className="lock-text">{isDoorOpening ? 'Unlocking...' : 'Click to Enter'}</span>
                </button>
              </div>
            </div>

            {/* Light Behind Door */}
            <div className="door-light">
              <div className="light-rays">
                <div className="ray ray-1"></div>
                <div className="ray ray-2"></div>
                <div className="ray ray-3"></div>
                <div className="ray ray-4"></div>
                <div className="ray ray-5"></div>
              </div>
            </div>

            {/* Door Shadow */}
            <div className="door-shadow"></div>
          </div>

          {/* Portal Message */}
          {isDoorOpening && (
            <div className="portal-message">
              <p className="portal-text">Welcome to the Hall of Enlightenment...</p>
              <div className="loading-dots">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;