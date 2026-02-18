import React, { useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import './Profile.css';

interface DebateHistory {
  id: number;
  topic: string;
  mode: string;
  opponent: string;
  result: 'Win' | 'Loss';
  date: string;
  points: number;
  duration: string;
  category: string;
}

interface ScoreBreakdown {
  argumentation: number;
  logic: number;
  evidence: number;
  rhetoric: number;
  rebuttal: number;
  conclusion: number;
}

interface AnalyticsData {
  totalDebates: number;
  wins: number;
  losses: number;
  winRate: number;
  totalPoints: number;
  averageScore: number;
  strongestCategory: string;
  weakestCategory: string;
  favoriteTopics: string[];
  peakPerformanceTime: string;
  longestStreak: number;
  currentStreak: number;
}

interface Reel {
  id: number;
  title: string;
  thumbnail: string;
  views: number;
  likes: number;
  date: string;
  duration: string;
  category: string;
}

type TabType = 'overview' | 'history' | 'analytics' | 'scorecard' | 'reels';

const ProfilePage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedDebate, setSelectedDebate] = useState<number | null>(null);

  // User Profile Data
  const userProfile = {
    name: 'Alex Johnson',
    username: '@alexdebater',
    avatar: '👤',
    rank: 47,
    tier: 'Senior Pro',
    level: 28,
    points: 8542,
    badges: ['🏆', '🔥', '💎', '⚡', '🌟', '🎯'],
    memberSince: 'January 2025',
    bio: 'Passionate debater | Philosophy enthusiast | Logic lover',
    location: 'Bengaluru, Karnataka',
    country: 'India'
  };

  // Analytics Data
  const analytics: AnalyticsData = {
    totalDebates: 190,
    wins: 156,
    losses: 34,
    winRate: 82.1,
    totalPoints: 8542,
    averageScore: 87.5,
    strongestCategory: 'Logic & Reasoning',
    weakestCategory: 'Evidence Presentation',
    favoriteTopics: ['Philosophy', 'Technology', 'Ethics'],
    peakPerformanceTime: '8 PM - 10 PM',
    longestStreak: 23,
    currentStreak: 12
  };

  // Debate History
  const debateHistory: DebateHistory[] = [
    {
      id: 1,
      topic: 'AI Ethics in Modern Society',
      mode: 'Duel of Minds (1v1)',
      opponent: 'Sarah Chen',
      result: 'Win',
      date: '2026-02-14',
      points: 125,
      duration: '32:45',
      category: 'Technology'
    },
    {
      id: 2,
      topic: 'Free Will vs Determinism',
      mode: 'Trinity Clash (3v3)',
      opponent: 'Team Phoenix',
      result: 'Win',
      date: '2026-02-12',
      points: 180,
      duration: '45:20',
      category: 'Philosophy'
    },
    {
      id: 3,
      topic: 'Universal Basic Income',
      mode: 'Oracle Challenge (1vAI)',
      opponent: 'AI Oracle',
      result: 'Loss',
      date: '2026-02-10',
      points: -30,
      duration: '28:15',
      category: 'Economics'
    },
    {
      id: 4,
      topic: 'Climate Change Policy',
      mode: 'Duel of Minds (1v1)',
      opponent: 'Marcus Liu',
      result: 'Win',
      date: '2026-02-08',
      points: 95,
      duration: '35:50',
      category: 'Politics'
    },
    {
      id: 5,
      topic: 'Consciousness and Reality',
      mode: 'Duel of Minds (1v1)',
      opponent: 'Emma Watson',
      result: 'Win',
      date: '2026-02-05',
      points: 110,
      duration: '38:30',
      category: 'Philosophy'
    }
  ];

  // Score Breakdown (Average across all debates)
  const averageScores: ScoreBreakdown = {
    argumentation: 92,
    logic: 95,
    evidence: 78,
    rhetoric: 88,
    rebuttal: 90,
    conclusion: 87
  };

  // Recent Reels
  const reels: Reel[] = [
    {
      id: 1,
      title: 'Epic Comeback in AI Ethics Debate',
      thumbnail: '🎬',
      views: 15420,
      likes: 2340,
      date: '2026-02-14',
      duration: '2:45',
      category: 'Highlights'
    },
    {
      id: 2,
      title: 'Perfect Logic Chain Breakdown',
      thumbnail: '🧠',
      views: 12890,
      likes: 1980,
      date: '2026-02-12',
      duration: '3:20',
      category: 'Analysis'
    },
    {
      id: 3,
      title: 'Best Rebuttals Compilation',
      thumbnail: '⚡',
      views: 9560,
      likes: 1450,
      date: '2026-02-10',
      duration: '4:15',
      category: 'Best Moments'
    },
    {
      id: 4,
      title: 'Philosophy Debate Masterclass',
      thumbnail: '🎓',
      views: 18750,
      likes: 3120,
      date: '2026-02-08',
      duration: '5:30',
      category: 'Educational'
    }
  ];

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const getResultColor = (result: string) => {
    return result === 'Win' ? '#10b981' : '#ef4444';
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return '#10b981';
    if (score >= 80) return '#3b82f6';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="profile-container">
      {/* Navigation */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Background */}
      <div className="profile-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Main Content */}
      <div className="profile-content">
        {/* Profile Header */}
        <div className="profile-header-section">
          <div className="profile-header-card">
            {/* Cover Image Area */}
            <div className="profile-cover">
              <div className="cover-gradient"></div>
            </div>

            {/* Profile Info */}
            <div className="profile-info-section">
              <div className="profile-avatar-container">
                <div className="avatar-glow"></div>
                <div className="profile-avatar">{userProfile.avatar}</div>
                <div className="avatar-level">Lvl {userProfile.level}</div>
              </div>

              <div className="profile-main-info">
                <h1 className="profile-name">{userProfile.name}</h1>
                <p className="profile-username">{userProfile.username}</p>
                <p className="profile-bio">{userProfile.bio}</p>
                <div className="profile-location">
                  📍 {userProfile.location}, {userProfile.country}
                </div>
              </div>

              <div className="profile-stats-quick">
                <div className="quick-stat">
                  <div className="quick-stat-value">#{userProfile.rank}</div>
                  <div className="quick-stat-label">Rank</div>
                </div>
                <div className="quick-stat">
                  <div className="quick-stat-value">{userProfile.tier}</div>
                  <div className="quick-stat-label">Tier</div>
                </div>
                <div className="quick-stat">
                  <div className="quick-stat-value">{userProfile.points.toLocaleString()}</div>
                  <div className="quick-stat-label">Points</div>
                </div>
              </div>

              <div className="profile-badges">
                {userProfile.badges.map((badge, idx) => (
                  <span key={idx} className="profile-badge">{badge}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="profile-tabs">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <span className="tab-icon">📊</span>
            <span className="tab-label">Overview</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <span className="tab-icon">📜</span>
            <span className="tab-label">History</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <span className="tab-icon">📈</span>
            <span className="tab-label">Analytics</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'scorecard' ? 'active' : ''}`}
            onClick={() => setActiveTab('scorecard')}
          >
            <span className="tab-icon">🎯</span>
            <span className="tab-label">Scorecard</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'reels' ? 'active' : ''}`}
            onClick={() => setActiveTab('reels')}
          >
            <span className="tab-icon">🎬</span>
            <span className="tab-label">Reels</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="overview-section">
              <div className="overview-grid">
                {/* Stats Card */}
                <div className="overview-card stats-card">
                  <h2 className="card-title">Performance Stats</h2>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-icon">🎮</div>
                      <div className="stat-info">
                        <div className="stat-value">{analytics.totalDebates}</div>
                        <div className="stat-label">Total Debates</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">🏆</div>
                      <div className="stat-info">
                        <div className="stat-value">{analytics.wins}</div>
                        <div className="stat-label">Wins</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">📊</div>
                      <div className="stat-info">
                        <div className="stat-value">{analytics.winRate}%</div>
                        <div className="stat-label">Win Rate</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">🔥</div>
                      <div className="stat-info">
                        <div className="stat-value">{analytics.currentStreak}</div>
                        <div className="stat-label">Current Streak</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="overview-card activity-card">
                  <h2 className="card-title">Recent Activity</h2>
                  <div className="activity-list">
                    {debateHistory.slice(0, 3).map(debate => (
                      <div key={debate.id} className="activity-item">
                        <div className="activity-icon" style={{ background: getResultColor(debate.result) }}>
                          {debate.result === 'Win' ? '✓' : '✗'}
                        </div>
                        <div className="activity-info">
                          <div className="activity-title">{debate.topic}</div>
                          <div className="activity-meta">
                            {debate.mode} • {debate.date}
                          </div>
                        </div>
                        <div className="activity-points" style={{ color: getResultColor(debate.result) }}>
                          {debate.points > 0 ? '+' : ''}{debate.points}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Categories */}
                <div className="overview-card categories-card">
                  <h2 className="card-title">Favorite Topics</h2>
                  <div className="categories-list">
                    {analytics.favoriteTopics.map((topic, idx) => (
                      <div key={idx} className="category-item">
                        <span className="category-rank">#{idx + 1}</span>
                        <span className="category-name">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="history-section">
              <div className="history-header">
                <h2 className="section-title">Debate History</h2>
                <p className="section-subtitle">{analytics.totalDebates} total debates</p>
              </div>
              
              <div className="history-list">
                {debateHistory.map(debate => (
                  <div key={debate.id} className="history-item">
                    <div className="history-item-header">
                      <div className="history-result" style={{ background: getResultColor(debate.result) }}>
                        {debate.result}
                      </div>
                      <div className="history-category">{debate.category}</div>
                    </div>
                    
                    <div className="history-item-body">
                      <h3 className="history-title">{debate.topic}</h3>
                      <div className="history-details">
                        <span className="history-detail">🎮 {debate.mode}</span>
                        <span className="history-detail">👤 vs {debate.opponent}</span>
                        <span className="history-detail">⏱️ {debate.duration}</span>
                        <span className="history-detail">📅 {debate.date}</span>
                      </div>
                    </div>
                    
                    <div className="history-item-footer">
                      <div className="history-points" style={{ color: getResultColor(debate.result) }}>
                        {debate.points > 0 ? '+' : ''}{debate.points} points
                      </div>
                      <button className="view-details-btn" onClick={() => setSelectedDebate(debate.id)}>
                        View Analysis →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="analytics-section">
              <div className="analytics-grid">
                <div className="analytics-card large-card">
                  <h2 className="card-title">Performance Overview</h2>
                  <div className="performance-chart">
                    <div className="win-loss-visual">
                      <div className="wins-section" style={{ width: `${analytics.winRate}%` }}>
                        <span className="wins-label">{analytics.wins} Wins</span>
                      </div>
                      <div className="losses-section" style={{ width: `${100 - analytics.winRate}%` }}>
                        <span className="losses-label">{analytics.losses} Losses</span>
                      </div>
                    </div>
                    <div className="chart-legend">
                      <div className="legend-item">
                        <span className="legend-color wins"></span>
                        <span className="legend-text">Wins: {analytics.winRate}%</span>
                      </div>
                      <div className="legend-item">
                        <span className="legend-color losses"></span>
                        <span className="legend-text">Losses: {(100 - analytics.winRate).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="analytics-card">
                  <h2 className="card-title">Strengths & Weaknesses</h2>
                  <div className="strength-weakness">
                    <div className="strength-item">
                      <div className="sw-icon">💪</div>
                      <div className="sw-label">Strongest</div>
                      <div className="sw-value">{analytics.strongestCategory}</div>
                    </div>
                    <div className="weakness-item">
                      <div className="sw-icon">📚</div>
                      <div className="sw-label">Needs Work</div>
                      <div className="sw-value">{analytics.weakestCategory}</div>
                    </div>
                  </div>
                </div>

                <div className="analytics-card">
                  <h2 className="card-title">Peak Performance</h2>
                  <div className="peak-info">
                    <div className="peak-icon">⏰</div>
                    <div className="peak-time">{analytics.peakPerformanceTime}</div>
                    <div className="peak-description">Best time to debate</div>
                  </div>
                </div>

                <div className="analytics-card">
                  <h2 className="card-title">Streak Records</h2>
                  <div className="streak-info">
                    <div className="streak-item">
                      <div className="streak-label">Current</div>
                      <div className="streak-value current">{analytics.currentStreak} 🔥</div>
                    </div>
                    <div className="streak-divider"></div>
                    <div className="streak-item">
                      <div className="streak-label">Best</div>
                      <div className="streak-value best">{analytics.longestStreak} 👑</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Scorecard Tab */}
          {activeTab === 'scorecard' && (
            <div className="scorecard-section">
              <div className="scorecard-header">
                <h2 className="section-title">Performance Scorecard</h2>
                <div className="average-score">
                  <span className="avg-label">Average Score:</span>
                  <span className="avg-value">{analytics.averageScore}/100</span>
                </div>
              </div>

              <div className="scorecard-grid">
                {Object.entries(averageScores).map(([category, score]) => (
                  <div key={category} className="score-item">
                    <div className="score-header">
                      <h3 className="score-category">
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </h3>
                      <span className="score-value" style={{ color: getScoreColor(score) }}>
                        {score}/100
                      </span>
                    </div>
                    <div className="score-bar-container">
                      <div 
                        className="score-bar-fill" 
                        style={{ 
                          width: `${score}%`,
                          background: getScoreColor(score)
                        }}
                      >
                        <span className="score-percentage">{score}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="scorecard-summary">
                <h3 className="summary-title">Score Analysis</h3>
                <div className="summary-content">
                  <p>Your strongest skill is <strong>Logic</strong> with an average score of <strong>95/100</strong>. 
                  Keep leveraging your analytical thinking in debates!</p>
                  <p>Focus on improving <strong>Evidence Presentation</strong> (78/100) by citing more credible sources 
                  and presenting data more effectively.</p>
                </div>
              </div>
            </div>
          )}

          {/* Reels Tab */}
          {activeTab === 'reels' && (
            <div className="reels-section">
              <div className="reels-header">
                <h2 className="section-title">Debate Reels</h2>
                <p className="section-subtitle">Your best debate moments</p>
              </div>

              <div className="reels-grid">
                {reels.map(reel => (
                  <div key={reel.id} className="reel-card">
                    <div className="reel-thumbnail">
                      <div className="reel-thumbnail-icon">{reel.thumbnail}</div>
                      <div className="reel-duration">{reel.duration}</div>
                      <div className="reel-play-button">▶</div>
                    </div>
                    <div className="reel-info">
                      <h3 className="reel-title">{reel.title}</h3>
                      <div className="reel-category">{reel.category}</div>
                      <div className="reel-stats">
                        <span className="reel-stat">👁️ {reel.views.toLocaleString()}</span>
                        <span className="reel-stat">❤️ {reel.likes.toLocaleString()}</span>
                      </div>
                      <div className="reel-date">{reel.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;