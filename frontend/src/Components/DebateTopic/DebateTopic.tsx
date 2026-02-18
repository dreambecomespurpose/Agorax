import React, { useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './DebateTopic.css';

// If using React Router, uncomment:
// import { useNavigate } from 'react-router-dom';

interface TopicOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  subtopics: string[];
}

const DebateTopic: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [hoveredTopic, setHoveredTopic] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // If using React Router, uncomment:
  // const navigate = useNavigate();

  const topics: TopicOption[] = [
    {
      id: 'technology-future',
      name: 'Technology & The Future',
      icon: '🚀',
      description: 'Explore AI, innovation, and tomorrow\'s possibilities',
      color: '#3b82f6',
      subtopics: ['Artificial Intelligence', 'Space Exploration', 'Quantum Computing', 'Biotechnology', 'Metaverse']
    },
    {
      id: 'ethics',
      name: 'Ethics',
      icon: '⚖️',
      description: 'Question morality, justice, and right versus wrong',
      color: '#ef4444',
      subtopics: ['Moral Philosophy', 'Justice Systems', 'Human Rights', 'Bioethics', 'Environmental Ethics']
    },
    {
      id: 'philosophy',
      name: 'Philosophy',
      icon: '🧠',
      description: 'Dive into existence, consciousness, and reality',
      color: '#8b5cf6',
      subtopics: ['Metaphysics', 'Epistemology', 'Logic', 'Existentialism', 'Free Will']
    },
    {
      id: 'psychology',
      name: 'Psychology',
      icon: '💭',
      description: 'Understand the human mind and behavior',
      color: '#ec4899',
      subtopics: ['Cognitive Science', 'Social Psychology', 'Behavioral Economics', 'Mental Health', 'Consciousness']
    },
    {
      id: 'miscellaneous',
      name: 'Miscellaneous',
      icon: '🌟',
      description: 'Everything else that sparks curiosity and debate',
      color: '#f59e0b',
      subtopics: ['Culture & Society', 'Politics', 'Economics', 'Education', 'Arts & Media']
    }
  ];

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopic(topicId);
    setIsTransitioning(true);

    setTimeout(() => {
      console.log(`Entering debate topic: ${topicId}`);
      // Navigate to debate arena with topic
      // With React Router:
      // navigate('/arena', { state: { topic: topicId } });
      
      // Or with window location:
      window.location.href = `/arena?topic=${topicId}`;
    }, 2000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    console.log('User logged out');
  };

  return (
    <div className="debate-topic-container">
      {/* Navigation Bar */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Animated Background */}
      <div className="topic-background">
        {/* Gradient orbs */}
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="gradient-orb orb-4"></div>

        {/* Floating geometric shapes */}
        <div className="geometric-shapes">
          {[...Array(15)].map((_, i) => (
            <div key={i} className={`geo-shape shape-${i + 1}`}></div>
          ))}
        </div>

        {/* Mesh gradient overlay */}
        <div className="mesh-gradient"></div>
      </div>

      {/* Main Content */}
      <div className="topic-content">
        {/* Header */}
        <div className="topic-header">
          <h1 className="topic-title">
            <span className="title-word word-1">Choose</span>
            <span className="title-word word-2">Your</span>
            <span className="title-word word-3">Battlefield</span>
          </h1>
          <p className="topic-subtitle">Select a domain where ideas collide</p>
        </div>

        {/* Topic Grid */}
        <div className="topics-grid">
          {topics.map((topic, index) => (
            <div
              key={topic.id}
              className={`topic-card ${selectedTopic === topic.id ? 'selected' : ''} ${hoveredTopic === topic.id ? 'hovered' : ''}`}
              style={{'--card-color': topic.color, '--card-index': index} as React.CSSProperties}
              onMouseEnter={() => setHoveredTopic(topic.id)}
              onMouseLeave={() => setHoveredTopic(null)}
              onClick={() => handleTopicSelect(topic.id)}
            >
              {/* Liquid morphism background */}
              <div className="liquid-bg">
                <div className="liquid-blob blob-1"></div>
                <div className="liquid-blob blob-2"></div>
                <div className="liquid-blob blob-3"></div>
              </div>

              {/* Glassmorphism layer */}
              <div className="glass-layer"></div>

              {/* Border glow */}
              <div className="border-glow"></div>

              {/* Content */}
              <div className="topic-card-content">
                {/* Icon container with 3D effect */}
                <div className="topic-icon-container">
                  <div className="icon-backdrop"></div>
                  <div className="icon-glow"></div>
                  <span className="topic-icon">{topic.icon}</span>
                  
                  {/* Orbiting particles */}
                  <div className="orbit-particles">
                    <div className="orbit-particle particle-1"></div>
                    <div className="orbit-particle particle-2"></div>
                    <div className="orbit-particle particle-3"></div>
                    <div className="orbit-particle particle-4"></div>
                  </div>
                </div>

                {/* Topic name */}
                <h2 className="topic-name">{topic.name}</h2>

                {/* Description */}
                <p className="topic-description">{topic.description}</p>

                {/* Subtopics with animated reveal */}
                <div className="subtopics-container">
                  <div className="subtopics-label">Explore:</div>
                  <div className="subtopics-list">
                    {topic.subtopics.map((subtopic, idx) => (
                      <span key={idx} className="subtopic-tag" style={{'--tag-delay': idx * 0.1} as React.CSSProperties}>
                        {subtopic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enter button */}
                <button className="topic-enter-btn">
                  <span className="btn-shine"></span>
                  <span className="btn-text">Enter Domain</span>
                  <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>

              {/* Ripple effect on hover */}
              <div className="ripple-effect"></div>

              {/* Corner accents */}
              <div className="corner-accent top-left"></div>
              <div className="corner-accent top-right"></div>
              <div className="corner-accent bottom-left"></div>
              <div className="corner-accent bottom-right"></div>
            </div>
          ))}
        </div>

        {/* Connection lines between topics (SVG overlay) */}
        <svg className="topic-connections" viewBox="0 0 1200 800">
          {/* Create a web of connections */}
          <path className="connection-line line-1" d="M300,200 Q600,100 900,200" />
          <path className="connection-line line-2" d="M300,200 L600,500" />
          <path className="connection-line line-3" d="M900,200 L600,500" />
          <path className="connection-line line-4" d="M200,500 L600,500" />
          <path className="connection-line line-5" d="M1000,500 L600,500" />
          
          {/* Animated particles traveling on lines */}
          <circle className="line-particle particle-path-1" r="3">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M300,200 Q600,100 900,200"
            />
          </circle>
          <circle className="line-particle particle-path-2" r="3">
            <animateMotion
              dur="3s"
              repeatCount="indefinite"
              path="M300,200 L600,500"
            />
          </circle>
          <circle className="line-particle particle-path-3" r="3">
            <animateMotion
              dur="3.5s"
              repeatCount="indefinite"
              path="M900,200 L600,500"
            />
          </circle>
        </svg>
      </div>

      {/* Transition Effect */}
      {isTransitioning && (
        <div className="topic-transition-overlay">
          <div className="transition-vortex">
            <div className="vortex-layer layer-1"></div>
            <div className="vortex-layer layer-2"></div>
            <div className="vortex-layer layer-3"></div>
            <div className="vortex-layer layer-4"></div>
            <div className="vortex-center">
              <span className="vortex-icon">
                {topics.find(t => t.id === selectedTopic)?.icon}
              </span>
            </div>
          </div>
          <p className="transition-topic-text">
            Entering {topics.find(t => t.id === selectedTopic)?.name}...
          </p>
          <div className="energy-bars">
            <div className="energy-bar bar-1"></div>
            <div className="energy-bar bar-2"></div>
            <div className="energy-bar bar-3"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebateTopic;