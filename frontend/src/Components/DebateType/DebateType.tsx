import React, { useState, useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import './DebateType.css';

// If using React Router, uncomment:
// import { useNavigate } from 'react-router-dom';

const DebateTypePage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // If using React Router, uncomment:
  // const navigate = useNavigate();

  useEffect(() => {
    // Show options after animation completes
    const timer = setTimeout(() => {
      setShowOptions(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleModeSelect = (mode: string) => {
    setSelectedMode(mode);
    setIsTransitioning(true);

    setTimeout(() => {
      // Navigate to mode route
      // With React Router:
      // navigate('/mode', { state: { selectedMode: mode } });
      
      // Or with window location:
      window.location.href = `/mode?type=${mode}`;
    }, 2000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    console.log('User logged out');
  };

  return (
    <div className="type-page-container">
      {/* Navigation Bar */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Cosmic Background */}
      <div className="cosmic-background">
        {/* Stars */}
        <div className="cosmic-stars stars-layer-1"></div>
        <div className="cosmic-stars stars-layer-2"></div>
        <div className="cosmic-stars stars-layer-3"></div>

        {/* Nebula Effects */}
        <div className="nebula nebula-1"></div>
        <div className="nebula nebula-2"></div>
        <div className="nebula nebula-3"></div>

        {/* Planets */}
        <div className="planet planet-1"></div>
        <div className="planet planet-2"></div>
      </div>

      {/* Main Content */}
      <div className="type-content">
        {/* Universe Brain */}
       


        {/* Title */}
        <div className="page-title">
          <h1 className="title-text">Choose Your Path to Enlightenment</h1>
          <p className="title-subtitle">Journey into the depths of knowledge</p>
        </div>

        {/* Mode Selection Cards */}
        {showOptions && (
          <div className={`mode-selection ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Case Study Based Mode */}
            <div 
              className={`mode-card ${selectedMode === 'analytical-scholar' ? 'selected' : ''}`}
              onClick={() => handleModeSelect('analytical-scholar')}
            >
              <div className="card-glow"></div>
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="card-title">Analytical Scholar</h2>
              <p className="card-description">Deep dive into documented scenarios and evidence-based reasoning</p>
              <div className="card-badge">Case Study Based</div>
              <div className="card-features">
                <span className="feature-tag">📊 Data-Driven</span>
                <span className="feature-tag">📚 Research-Focused</span>
                <span className="feature-tag">🔬 Evidence-Based</span>
              </div>
              <button className="card-button">
                <span>Enter Scholar Mode</span>
                <svg className="button-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>

            {/* Role/Situation Based Mode */}
            <div 
              className={`mode-card ${selectedMode === 'dynamic-navigator' ? 'selected' : ''}`}
              onClick={() => handleModeSelect('dynamic-navigator')}
            >
              <div className="card-glow"></div>
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="card-title">Dynamic Navigator</h2>
              <p className="card-description">Immerse yourself in real-world scenarios and adaptive challenges</p>
              <div className="card-badge">Role & Situation Based</div>
              <div className="card-features">
                <span className="feature-tag">🎭 Role-Playing</span>
                <span className="feature-tag">⚡ Real-Time</span>
                <span className="feature-tag">🌊 Adaptive</span>
              </div>
              <button className="card-button">
                <span>Enter Navigator Mode</span>
                <svg className="button-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Transition Effect */}
        {isTransitioning && (
          <div className="transition-overlay">
            <div className="transition-content">
              <div className="transition-spinner"></div>
              <p className="transition-text">
                Entering {selectedMode === 'analytical-scholar' ? 'Scholar' : 'Navigator'} Mode...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DebateTypePage;