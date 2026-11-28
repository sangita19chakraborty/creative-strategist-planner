import React from 'react';

const Sidebar = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📋' },
    { id: 'role', label: 'Role', icon: '🎯' },
    { id: 'skills', label: 'Skills Map', icon: '🗺️' },
    { id: 'learn', label: 'Learn', icon: '📚' },
    { id: 'courses', label: 'Courses', icon: '🎓' },
    { id: 'projects', label: 'Projects', icon: '🛠️' },
    { id: 'planner', label: '12-Week Plan', icon: '📅' },
    { id: 'apply', label: 'Apply', icon: '🚀' },
    { id: 'tools', label: 'Tools', icon: '🔧' },
    { id: 'resources', label: 'Resources', icon: '📖' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Creative Strategist Planner</h1>
        <p className="subtitle">12-Week Path to Junior Role</p>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {tabs.map(tab => (
            <li key={tab.id}>
              <button
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => onTabChange(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-label">{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">
        <p className="progress-text">Progress tracking saved locally</p>
      </div>
    </aside>
  );
};

export default Sidebar;