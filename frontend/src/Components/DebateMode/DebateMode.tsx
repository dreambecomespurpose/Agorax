import React, { useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './DebateMode.css';

// If using React Router, uncomment:
// import { useNavigate } from 'react-router-dom';

interface DebateModeOption {
  id: string;
  name: string;
  tagline: string;
  description: string;
  participants: string;
  difficulty: string;
  features: string[];
}

const DebateMode: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hoveredMode, setHoveredMode] = useState<string | null>(null);
  
  // If using React Router, uncomment:
  // const navigate = useNavigate();

  const debateModes: DebateModeOption[] = [
    {
      id: 'duel-of-minds',
      name: 'Duel of Minds',
      tagline: '1:1 Intellectual Combat',
      description: 'Face your opponent in a pure battle of wit and reasoning. Two minds, one truth.',
      participants: '1 vs 1',
      difficulty: 'Intense',
      features: ['Direct confrontation', 'Real-time rebuttals', 'Skill-based matching']
    },
    {
      id: 'oracle-challenge',
      name: 'Oracle Challenge',
      tagline: 'Human vs AI Wisdom',
      description: 'Challenge the artificial oracle. Test your reasoning against advanced AI intelligence.',
      participants: '1 vs AI',
      difficulty: 'Legendary',
      features: ['AI opponent', 'Adaptive difficulty', 'Learning algorithms']
    },
    {
      id: 'trinity-clash',
      name: 'Trinity Clash',
      tagline: '3:3 Strategic Warfare',
      description: 'Coordinate with your team in a complex battle of ideas. Strategy meets eloquence.',
      participants: '3 vs 3',
      difficulty: 'Epic',
      features: ['Team coordination', 'Role specialization', 'Strategic planning']
    }
  ];

  const handleModeSelect = (modeId: string) => {
    setSelectedMode(modeId);
    setIsTransitioning(true);

    setTimeout(() => {
      console.log(`Entering ${modeId} mode...`);
      // Navigate to debate arena
      // With React Router:
      // navigate('/arena', { state: { mode: modeId } });
      
      // Or with window location:
      window.location.href = `/arena?mode=${modeId}`;
    }, 2500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    console.log('User logged out');
  };

  return (
    <div className="debate-mode-container">
      {/* Navigation Bar */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Cosmic Background */}
      <div className="cosmic-arena-background">
        {/* Nebula clouds */}
        <div className="nebula-cloud cloud-1"></div>
        <div className="nebula-cloud cloud-2"></div>
        <div className="nebula-cloud cloud-3"></div>

        {/* Stars */}
        <div className="star-particles">
          {[...Array(50)].map((_, i) => (
            <div key={i} className={`star star-${i + 1}`}></div>
          ))}
        </div>

        {/* Energy grid */}
        <div className="energy-grid">
          <div className="grid-line horizontal line-1"></div>
          <div className="grid-line horizontal line-2"></div>
          <div className="grid-line horizontal line-3"></div>
          <div className="grid-line vertical line-4"></div>
          <div className="grid-line vertical line-5"></div>
          <div className="grid-line vertical line-6"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="debate-mode-content">
        {/* Page Title */}
        <div className="mode-header">
          <h1 className="mode-title">Select Your Battle Arena</h1>
          <p className="mode-subtitle">Choose your path to intellectual supremacy</p>
        </div>

        {/* Debate Mode Cards with Cosmic Connections */}
        <div className="debate-modes-container">
          {debateModes.map((mode, index) => (
            <div
              key={mode.id}
              className={`debate-mode-card ${selectedMode === mode.id ? 'selected' : ''} ${hoveredMode === mode.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredMode(mode.id)}
              onMouseLeave={() => setHoveredMode(null)}
              onClick={() => handleModeSelect(mode.id)}
            >
              {/* 3D Card Container */}
              <div className="card-3d-container">
                {/* Cosmic waves connecting to card */}
                <svg className="cosmic-wave-connection" viewBox="0 0 200 200">
                  <path 
                    className="wave-path wave-1" 
                    d="M0,100 Q50,80 100,100 T200,100" 
                  />
                  <path 
                    className="wave-path wave-2" 
                    d="M0,100 Q50,120 100,100 T200,100" 
                  />
                  <circle className="wave-node node-start" cx="0" cy="100" r="3" />
                  <circle className="wave-node node-mid" cx="100" cy="100" r="4" />
                  <circle className="wave-node node-end" cx="200" cy="100" r="3" />
                </svg>

                {/* Card face */}
                <div className="card-face">
                  {/* Holographic overlay */}
                  <div className="holographic-overlay"></div>

                  {/* Participants visualization */}
                  <div className="participants-visual">
                    {mode.id === 'duel-of-minds' && (
                      <div className="duel-visual">
                        <div className="participant-node left-node">
                          <div className="node-pulse"></div>
                        </div>
                        <div className="connection-beam"></div>
                        <div className="participant-node right-node">
                          <div className="node-pulse"></div>
                        </div>
                      </div>
                    )}
                    
                    {mode.id === 'oracle-challenge' && (
                      <div className="oracle-visual">
                        <div className="human-node">
                          <div className="node-pulse"></div>
                        </div>
                        <div className="ai-waves">
                          <div className="ai-wave wave-1"></div>
                          <div className="ai-wave wave-2"></div>
                          <div className="ai-wave wave-3"></div>
                        </div>
                        <div className="ai-node">
                          <div className="ai-core"></div>
                          <div className="ai-ring ring-1"></div>
                          <div className="ai-ring ring-2"></div>
                        </div>
                      </div>
                    )}
                    
                    {mode.id === 'trinity-clash' && (
                      <div className="trinity-visual">
                        <div className="team-side left-team">
                          <div className="team-node node-1"><div className="node-pulse"></div></div>
                          <div className="team-node node-2"><div className="node-pulse"></div></div>
                          <div className="team-node node-3"><div className="node-pulse"></div></div>
                          <svg className="team-connections" viewBox="0 0 100 100">
                            <line x1="20" y1="20" x2="50" y2="50" className="team-link" />
                            <line x1="20" y1="80" x2="50" y2="50" className="team-link" />
                            <line x1="20" y1="20" x2="20" y2="80" className="team-link" />
                          </svg>
                        </div>
                        <div className="versus-symbol">VS</div>
                        <div className="team-side right-team">
                          <div className="team-node node-1"><div className="node-pulse"></div></div>
                          <div className="team-node node-2"><div className="node-pulse"></div></div>
                          <div className="team-node node-3"><div className="node-pulse"></div></div>
                          <svg className="team-connections" viewBox="0 0 100 100">
                            <line x1="80" y1="20" x2="50" y2="50" className="team-link" />
                            <line x1="80" y1="80" x2="50" y2="50" className="team-link" />
                            <line x1="80" y1="20" x2="80" y2="80" className="team-link" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mode Info */}
                  <div className="mode-info">
                    <div className="mode-badge">{mode.participants}</div>
                    <h2 className="mode-name">{mode.name}</h2>
                    <p className="mode-tagline">{mode.tagline}</p>
                    <p className="mode-description">{mode.description}</p>
                    
                    <div className="mode-difficulty">
                      <span className="difficulty-label">Difficulty:</span>
                      <span className={`difficulty-value ${mode.difficulty.toLowerCase()}`}>
                        {mode.difficulty}
                      </span>
                    </div>

                    <div className="mode-features">
                      {mode.features.map((feature, idx) => (
                        <span key={idx} className="feature-item">
                          <span className="feature-bullet">◆</span>
                          {feature}
                        </span>
                      ))}
                    </div>

                    <button className="enter-arena-button">
                      <span className="button-glow"></span>
                      <span className="button-text">Enter Arena</span>
                      <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* 3D shadow */}
                <div className="card-shadow"></div>
              </div>

              {/* Energy particles around card */}
              <div className="card-energy-particles">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className={`energy-particle particle-${i + 1}`}></div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cosmic Connection Waves Between All Cards */}
        <svg className="cosmic-connections" viewBox="0 0 1200 400">
          {/* Wave from card 1 to card 2 */}
          <path 
            className="connection-wave wave-1-2" 
            d="M200,200 Q350,150 500,200" 
          />
          {/* Wave from card 2 to card 3 */}
          <path 
            className="connection-wave wave-2-3" 
            d="M700,200 Q850,150 1000,200" 
          />
          {/* Wave from card 1 to card 3 (bottom arc) */}
          <path 
            className="connection-wave wave-1-3" 
            d="M200,200 Q600,300 1000,200" 
          />
          
          {/* Energy nodes at intersections */}
          <circle className="connection-node" cx="350" cy="175" r="4" />
          <circle className="connection-node" cx="850" cy="175" r="4" />
          <circle className="connection-node" cx="600" cy="250" r="5" />
        </svg>
      </div>

      {/* Transition Overlay */}
      {isTransitioning && (
        <div className="transition-overlay">
          <div className="transition-portal">
            <div className="portal-ring ring-1"></div>
            <div className="portal-ring ring-2"></div>
            <div className="portal-ring ring-3"></div>
            <div className="portal-core"></div>
          </div>
          <p className="transition-text">
            Entering {debateModes.find(m => m.id === selectedMode)?.name}...
          </p>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebateMode;