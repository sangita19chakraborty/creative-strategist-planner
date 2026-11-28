import React from 'react';
import { ROLE_INFO, COURSES, PROJECTS, WEEKLY_PLAN } from '../data/plannerData';

const Overview = () => {
  const totalCourses = COURSES.length;
  const completedCourses = COURSES.filter(c => c.completed).length;
  const totalProjects = PROJECTS.length;
  const completedProjects = PROJECTS.filter(p => p.completed).length;
  const totalWeeks = WEEKLY_PLAN.reduce((acc, phase) => acc + phase.weeks.length, 0);

  return (
    <div className="tab-content overview">
      <header className="content-header">
        <h2>Overview</h2>
        <p className="tagline">Your 12-week path to a Junior Creative Strategist role in paid social ads</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📅</span>
          <div className="stat-info">
            <span className="stat-value">{totalWeeks}</span>
            <span className="stat-label">Weeks</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🎓</span>
          <div className="stat-info">
            <span className="stat-value">{completedCourses}/{totalCourses}</span>
            <span className="stat-label">Courses Done</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🛠️</span>
          <div className="stat-info">
            <span className="stat-value">{completedProjects}/{totalProjects}</span>
            <span className="stat-label">Projects Done</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <div className="stat-info">
            <span className="stat-value">~10h</span>
            <span className="stat-label">Hours/Week</span>
          </div>
        </div>
      </div>

      <div className="section-grid">
        <section className="section-card">
          <h3>🎯 Target Role</h3>
          <p>{ROLE_INFO.description}</p>
          <p><strong>Focus:</strong> {ROLE_INFO.focus}</p>
          <p><strong>Distinction:</strong> {ROLE_INFO.distinction}</p>
          <div className="search-terms">
            <strong>Search for:</strong>
            <ul>
              {ROLE_INFO.searchTerms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-card">
          <h3>📚 6 Courses</h3>
          <ul className="course-list">
            {COURSES.map(course => (
              <li key={course.id} className={course.completed ? 'completed' : ''}>
                <input
                  type="checkbox"
                  checked={course.completed}
                  onChange={() => {}}
                  disabled
                />
                <span>{course.name}</span>
                <small>Week {course.week} • {course.time} • {course.cost}</small>
              </li>
            ))}
          </ul>
        </section>

        <section className="section-card">
          <h3>🛠️ 4 Portfolio Projects</h3>
          <ul className="project-list">
            {PROJECTS.map(project => (
              <li key={project.id} className={project.completed ? 'completed' : ''}>
                <input type="checkbox" checked={project.completed} onChange={() => {}} disabled />
                <span>{project.title}</span>
                <small>{project.phase}</small>
              </li>
            ))}
          </ul>
        </section>

        <section className="section-card">
          <h3>📅 4 Phases</h3>
          <ul className="phase-list">
            {WEEKLY_PLAN.map((phase, i) => (
              <li key={i}>
                <strong>{phase.phase}</strong>
                <span>{phase.weeks.length} weeks</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="btn primary">📥 Download Planner PDF</button>
          <button className="btn secondary">📊 Export Progress CSV</button>
          <button className="btn secondary">🔗 Copy Job Search Keywords</button>
        </div>
      </div>
    </div>
  );
};

export default Overview;