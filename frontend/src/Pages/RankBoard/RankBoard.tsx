import React, { useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import './RankBoard.css';

interface Debater {
  id: number;
  name: string;
  rank: number;
  tier: string;
  points: number;
  wins: number;
  losses: number;
  winRate: number;
  avatar: string;
  country: string;
  state: string;
  badges: string[];
  streak: number;
}

interface UserProfile extends Debater {
  totalDebates: number;
  favoriteTopics: string[];
  achievements: number;
}

const RankBoard: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All');
  const [sortBy, setSortBy] = useState<'rank' | 'points' | 'winRate'>('rank');

  // User's own profile
  const userProfile: UserProfile = {
    id: 999,
    name: 'You',
    rank: 47,
    tier: 'Senior Pro',
    points: 8542,
    wins: 156,
    losses: 34,
    winRate: 82.1,
    avatar: '👤',
    country: 'India',
    state: 'Karnataka',
    badges: ['🏆', '🔥', '💎', '⚡'],
    streak: 12,
    totalDebates: 190,
    favoriteTopics: ['Philosophy', 'Technology'],
    achievements: 24
  };

  // Mock top debaters data - Extended list for filtering
  const allDebaters: Debater[] = [
    {
      id: 1,
      name: 'Alexandra Chen',
      rank: 1,
      tier: 'Ultra Senior Pro Max',
      points: 25840,
      wins: 487,
      losses: 13,
      winRate: 97.4,
      avatar: '👑',
      country: 'Singapore',
      state: 'Singapore',
      badges: ['👑', '🏆', '💎', '⚡', '🔥', '🌟'],
      streak: 45
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      rank: 2,
      tier: 'Ultra Senior Pro Max',
      points: 24120,
      wins: 453,
      losses: 21,
      winRate: 95.6,
      avatar: '🎖️',
      country: 'USA',
      state: 'California',
      badges: ['🏆', '💎', '⚡', '🔥', '🌟'],
      streak: 38
    },
    {
      id: 3,
      name: 'Yuki Tanaka',
      rank: 3,
      tier: 'Senior Pro Max',
      points: 22650,
      wins: 421,
      losses: 29,
      winRate: 93.6,
      avatar: '🥋',
      country: 'Japan',
      state: 'Tokyo',
      badges: ['🏆', '💎', '⚡', '🔥'],
      streak: 31
    },
    {
      id: 4,
      name: 'Emma Thompson',
      rank: 4,
      tier: 'Senior Pro Max',
      points: 21340,
      wins: 398,
      losses: 35,
      winRate: 91.9,
      avatar: '🎯',
      country: 'UK',
      state: 'London',
      badges: ['🏆', '💎', '⚡', '🔥'],
      streak: 27
    },
    {
      id: 5,
      name: 'Raj Kumar',
      rank: 5,
      tier: 'Senior Pro Max',
      points: 19870,
      wins: 372,
      losses: 41,
      winRate: 90.1,
      avatar: '🧠',
      country: 'India',
      state: 'Maharashtra',
      badges: ['🏆', '💎', '⚡'],
      streak: 23
    },
    {
      id: 6,
      name: 'Sophie Martin',
      rank: 6,
      tier: 'Senior Pro',
      points: 18540,
      wins: 345,
      losses: 48,
      winRate: 87.8,
      avatar: '💫',
      country: 'USA',
      state: 'New York',
      badges: ['🏆', '💎', '⚡'],
      streak: 19
    },
    {
      id: 7,
      name: 'Arjun Patel',
      rank: 7,
      tier: 'Senior Pro',
      points: 17230,
      wins: 328,
      losses: 53,
      winRate: 86.1,
      avatar: '🎨',
      country: 'India',
      state: 'Karnataka',
      badges: ['🏆', '💎'],
      streak: 16
    },
    {
      id: 8,
      name: 'Lisa Wang',
      rank: 8,
      tier: 'Senior Pro',
      points: 16120,
      wins: 312,
      losses: 59,
      winRate: 84.1,
      avatar: '🌸',
      country: 'Singapore',
      state: 'Singapore',
      badges: ['🏆', '💎'],
      streak: 14
    },
    {
      id: 9,
      name: 'James Wilson',
      rank: 9,
      tier: 'Senior',
      points: 14890,
      wins: 289,
      losses: 67,
      winRate: 81.2,
      avatar: '⚔️',
      country: 'UK',
      state: 'Manchester',
      badges: ['🏆'],
      streak: 11
    },
    {
      id: 10,
      name: 'Maria Garcia',
      rank: 10,
      tier: 'Senior',
      points: 13650,
      wins: 267,
      losses: 74,
      winRate: 78.3,
      avatar: '🌟',
      country: 'USA',
      state: 'Texas',
      badges: ['🏆'],
      streak: 9
    },
    {
      id: 11,
      name: 'Kenji Nakamura',
      rank: 11,
      tier: 'Senior',
      points: 12340,
      wins: 245,
      losses: 82,
      winRate: 74.9,
      avatar: '🎭',
      country: 'Japan',
      state: 'Osaka',
      badges: ['🏆'],
      streak: 7
    },
    {
      id: 12,
      name: 'Priya Sharma',
      rank: 12,
      tier: 'Advanced',
      points: 11120,
      wins: 223,
      losses: 89,
      winRate: 71.5,
      avatar: '🦋',
      country: 'India',
      state: 'Delhi',
      badges: [],
      streak: 5
    },
    {
      id: 13,
      name: 'David Lee',
      rank: 13,
      tier: 'Advanced',
      points: 9870,
      wins: 198,
      losses: 97,
      winRate: 67.1,
      avatar: '🎪',
      country: 'USA',
      state: 'California',
      badges: [],
      streak: 4
    },
    {
      id: 14,
      name: 'Sarah Johnson',
      rank: 14,
      tier: 'Advanced',
      points: 8540,
      wins: 176,
      losses: 103,
      winRate: 63.1,
      avatar: '🌺',
      country: 'UK',
      state: 'London',
      badges: [],
      streak: 3
    },
    {
      id: 15,
      name: 'Amit Singh',
      rank: 15,
      tier: 'Intermediate',
      points: 7230,
      wins: 154,
      losses: 112,
      winRate: 57.9,
      avatar: '🎯',
      country: 'India',
      state: 'Karnataka',
      badges: [],
      streak: 2
    }
  ];

  // Filter and sort debaters
  const getFilteredAndSortedDebaters = (): Debater[] => {
    let filtered = [...allDebaters];

    // Apply country filter
    if (selectedCountry !== 'All') {
      filtered = filtered.filter(d => d.country === selectedCountry);
    }

    // Apply state filter
    if (selectedState !== 'All') {
      filtered = filtered.filter(d => d.state === selectedState);
    }

    // Apply tier filter
    if (selectedTier !== 'All') {
      filtered = filtered.filter(d => d.tier === selectedTier);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'points':
          return b.points - a.points;
        case 'winRate':
          return b.winRate - a.winRate;
        case 'rank':
        default:
          return a.rank - b.rank;
      }
    });

    return filtered;
  };

  const filteredDebaters = getFilteredAndSortedDebaters();
  const topDebaters = filteredDebaters.slice(0, 3);
  const remainingDebaters = filteredDebaters.slice(3);

  const tiers = [
    'All',
    'Beginner',
    'Intermediate',
    'Advanced',
    'Senior',
    'Senior Pro',
    'Senior Pro Max',
    'Ultra Senior Pro Max'
  ];

  const countries = ['All', 'India', 'USA', 'UK', 'Singapore', 'Japan'];
  const states = ['All', 'Karnataka', 'Maharashtra', 'California', 'London', 'Tokyo', 'Singapore'];

  const getTierColor = (tier: string): string => {
    const colors: { [key: string]: string } = {
      'Beginner': '#10b981',
      'Intermediate': '#3b82f6',
      'Advanced': '#8b5cf6',
      'Senior': '#ec4899',
      'Senior Pro': '#f59e0b',
      'Senior Pro Max': '#ef4444',
      'Ultra Senior Pro Max': '#fbbf24'
    };
    return colors[tier] || '#6b7280';
  };

  const getRankMedal = (rank: number): string => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '';
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="rankboard-container">
      {/* Navigation */}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {/* Background */}
      <div className="rankboard-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        
        {/* Floating trophies */}
        <div className="floating-icons">
          {['🏆', '👑', '💎', '⚡', '🔥', '🌟'].map((icon, i) => (
            <div key={i} className={`floating-icon icon-${i + 1}`}>{icon}</div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="rankboard-content">
        {/* Header */}
        <div className="rankboard-header">
          <h1 className="rankboard-title">
            <span className="title-icon">🏆</span>
            <span className="title-text">Debate Champions</span>
            <span className="title-icon">🏆</span>
          </h1>
          <p className="rankboard-subtitle">Rise through the ranks and claim your glory</p>
        </div>

        {/* User's Own Rank Card - LARGE DISPLAY */}
        <div className="user-rank-showcase">
          <div className="showcase-glow"></div>
          <div className="showcase-card">
            <div className="showcase-header">
              <div className="showcase-label">Your Ranking</div>
              <div className="showcase-badges">
                {userProfile.badges.map((badge, idx) => (
                  <span key={idx} className="showcase-badge">{badge}</span>
                ))}
              </div>
            </div>

            <div className="showcase-body">
              {/* Rank Display */}
              <div className="showcase-rank-display">
                <div className="rank-number">#{userProfile.rank}</div>
                <div className="rank-tier" style={{ '--tier-color': getTierColor(userProfile.tier) } as React.CSSProperties}>
                  {userProfile.tier}
                </div>
              </div>

              {/* Stats Grid */}
              <div className="showcase-stats">
                <div className="showcase-stat">
                  <div className="stat-value">{userProfile.points.toLocaleString()}</div>
                  <div className="stat-label">Points</div>
                </div>
                <div className="showcase-stat">
                  <div className="stat-value">{userProfile.wins}</div>
                  <div className="stat-label">Wins</div>
                </div>
                <div className="showcase-stat">
                  <div className="stat-value">{userProfile.winRate}%</div>
                  <div className="stat-label">Win Rate</div>
                </div>
                <div className="showcase-stat">
                  <div className="stat-value">{userProfile.streak}</div>
                  <div className="stat-label">Streak 🔥</div>
                </div>
              </div>

              {/* Progress to Next Tier */}
              <div className="tier-progress">
                <div className="progress-label">
                  <span>Progress to Senior Pro Max</span>
                  <span>{userProfile.points} / 10,000</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${(userProfile.points / 10000) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-container">
            {/* Country Filter */}
            <div className="filter-group">
              <label className="filter-label">🌍 Country</label>
              <select 
                className="filter-select"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
              >
                {countries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>

            {/* State Filter */}
            <div className="filter-group">
              <label className="filter-label">📍 State</label>
              <select 
                className="filter-select"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* Tier Filter */}
            <div className="filter-group">
              <label className="filter-label">⭐ Tier</label>
              <select 
                className="filter-select"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
              >
                {tiers.map(tier => (
                  <option key={tier} value={tier}>{tier}</option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="filter-group">
              <label className="filter-label">🔄 Sort By</label>
              <select 
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="rank">Rank</option>
                <option value="points">Points</option>
                <option value="winRate">Win Rate</option>
              </select>
            </div>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="podium-section">
          {filteredDebaters.length >= 3 ? (
            <div className="podium-container">
              {/* 2nd Place */}
              <div className="podium-position position-2">
                <div className="podium-card">
                  <div className="position-medal">🥈</div>
                  <div className="position-avatar">{topDebaters[1].avatar}</div>
                  <div className="position-name">{topDebaters[1].name}</div>
                  <div className="position-tier" style={{ '--tier-color': getTierColor(topDebaters[1].tier) } as React.CSSProperties}>
                    {topDebaters[1].tier}
                  </div>
                  <div className="position-points">{topDebaters[1].points.toLocaleString()} pts</div>
                  <div className="position-badges">
                    {topDebaters[1].badges.map((badge, idx) => (
                      <span key={idx} className="position-badge">{badge}</span>
                    ))}
                  </div>
                </div>
                <div className="podium-stand stand-2">
                  <div className="stand-number">2</div>
                </div>
              </div>

              {/* 1st Place */}
              <div className="podium-position position-1">
                <div className="podium-card champion-card">
                  <div className="champion-crown">👑</div>
                  <div className="position-medal">🥇</div>
                  <div className="position-avatar champion-avatar">{topDebaters[0].avatar}</div>
                  <div className="position-name champion-name">{topDebaters[0].name}</div>
                  <div className="position-tier" style={{ '--tier-color': getTierColor(topDebaters[0].tier) } as React.CSSProperties}>
                    {topDebaters[0].tier}
                  </div>
                  <div className="position-points champion-points">{topDebaters[0].points.toLocaleString()} pts</div>
                  <div className="position-badges">
                    {topDebaters[0].badges.map((badge, idx) => (
                      <span key={idx} className="position-badge">{badge}</span>
                    ))}
                  </div>
                </div>
                <div className="podium-stand stand-1">
                  <div className="stand-number">1</div>
                </div>
              </div>

              {/* 3rd Place */}
              <div className="podium-position position-3">
                <div className="podium-card">
                  <div className="position-medal">🥉</div>
                  <div className="position-avatar">{topDebaters[2].avatar}</div>
                  <div className="position-name">{topDebaters[2].name}</div>
                  <div className="position-tier" style={{ '--tier-color': getTierColor(topDebaters[2].tier) } as React.CSSProperties}>
                    {topDebaters[2].tier}
                  </div>
                  <div className="position-points">{topDebaters[2].points.toLocaleString()} pts</div>
                  <div className="position-badges">
                    {topDebaters[2].badges.map((badge, idx) => (
                      <span key={idx} className="position-badge">{badge}</span>
                    ))}
                  </div>
                </div>
                <div className="podium-stand stand-3">
                  <div className="stand-number">3</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="no-results">
              <p className="no-results-text">No debaters found matching the selected filters.</p>
            </div>
          )}
        </div>

        {/* Rankings List (4th onwards) */}
        <div className="rankings-list">
          <div className="list-header">
            <h2 className="list-title">
              {filteredDebaters.length > 3 ? 'Top Debaters' : 'All Debaters'}
              <span className="results-count"> ({filteredDebaters.length} results)</span>
            </h2>
          </div>

          {remainingDebaters.length > 0 ? (
            remainingDebaters.map((debater, index) => (
              <div key={debater.id} className="rank-item">
                <div className="rank-item-glow"></div>
                
                <div className="rank-item-number">
                  <span className="rank-hash">#</span>
                  <span className="rank-value">{debater.rank}</span>
                </div>

                <div className="rank-item-avatar">{debater.avatar}</div>

                <div className="rank-item-info">
                  <div className="rank-item-name">{debater.name}</div>
                  <div className="rank-item-location">
                    📍 {debater.state}, {debater.country}
                  </div>
                </div>

                <div className="rank-item-tier">
                  <span 
                    className="tier-badge" 
                    style={{ '--tier-color': getTierColor(debater.tier) } as React.CSSProperties}
                  >
                    {debater.tier}
                  </span>
                </div>

                <div className="rank-item-stats">
                  <div className="rank-stat">
                    <span className="stat-icon">💎</span>
                    <span className="stat-text">{debater.points.toLocaleString()}</span>
                  </div>
                  <div className="rank-stat">
                    <span className="stat-icon">🏆</span>
                    <span className="stat-text">{debater.wins}W</span>
                  </div>
                  <div className="rank-stat">
                    <span className="stat-icon">📊</span>
                    <span className="stat-text">{debater.winRate}%</span>
                  </div>
                  <div className="rank-stat">
                    <span className="stat-icon">🔥</span>
                    <span className="stat-text">{debater.streak}</span>
                  </div>
                </div>

                <div className="rank-item-badges">
                  {debater.badges.map((badge, idx) => (
                    <span key={idx} className="rank-badge">{badge}</span>
                  ))}
                </div>
              </div>
            ))
          ) : filteredDebaters.length <= 3 ? (
            <div className="no-more-results">
              <p className="no-more-text">Only top 3 debaters match the current filters.</p>
            </div>
          ) : null}
        </div>

        {/* Tier Information */}
        <div className="tier-info-section">
          <h2 className="tier-info-title">Ranking Tiers</h2>
          <div className="tier-info-grid">
            {tiers.filter(t => t !== 'All').map((tier, index) => (
              <div key={tier} className="tier-info-card" style={{ '--tier-color': getTierColor(tier) } as React.CSSProperties}>
                <div className="tier-info-icon">
                  {index === tiers.length - 2 ? '👑' : 
                   index === tiers.length - 3 ? '💎' :
                   index === tiers.length - 4 ? '⚡' :
                   index === tiers.length - 5 ? '🔥' :
                   index === tiers.length - 6 ? '⭐' :
                   index === tiers.length - 7 ? '🎯' : '🌱'}
                </div>
                <div className="tier-info-name">{tier}</div>
                <div className="tier-info-requirement">
                  {index === 0 ? '0 - 500 pts' :
                   index === 1 ? '500 - 2,000 pts' :
                   index === 2 ? '2,000 - 5,000 pts' :
                   index === 3 ? '5,000 - 10,000 pts' :
                   index === 4 ? '10,000 - 15,000 pts' :
                   index === 5 ? '15,000 - 20,000 pts' : '20,000+ pts'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankBoard;