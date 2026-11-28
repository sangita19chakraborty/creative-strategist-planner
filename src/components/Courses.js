import React, { useState, useEffect } from 'react';
import { COURSES } from '../data/plannerData';

const STORAGE_KEY = 'creative-strategist-courses';

const Courses = () => {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return COURSES;
      }
    }
    return COURSES;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  const toggleCourse = (id) => {
    setCourses(prev => prev.map(c =>
      c.id === id ? { ...c, completed: !c.completed } : c
    ));
  };

  const completedCount = courses.filter(c => c.completed).length;

  return (
    <div className="tab-content courses">
      <header className="content-header">
        <h2>🎓 Courses & Certifications</h2>
        <p className="tagline">Take the six courses in order and make one small piece of work after each. Confirm cost at sign-up, especially for Meta's live sessions.</p>
      </header>

      <div className="progress-summary">
        <span>{completedCount}/{courses.length} completed</span>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(completedCount/courses.length)*100}%` }}></div>
        </div>
      </div>

      <div className="courses-grid">
        {courses.map(course => (
          <article key={course.id} className={`course-card ${course.completed ? 'completed' : ''}`}>
            <div className="course-header">
              <h3>{course.name}</h3>
              <span className="week-badge">Week {course.week}</span>
            </div>

            <div className="course-meta">
              <div className="meta-item">
                <span className="meta-label">Platform:</span>
                <span>{course.platform}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Time:</span>
                <span>{course.time}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Cost:</span>
                <span>{course.cost}</span>
              </div>
            </div>

            <div className="course-deliverable">
              <strong>After completing, make:</strong> {course.deliverable}
            </div>

            <div className="course-actions">
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
              >
                🔗 Open Course
              </a>
              <label className="completion-toggle">
                <input
                  type="checkbox"
                  checked={course.completed}
                  onChange={() => toggleCourse(course.id)}
                />
                <span>Mark Complete</span>
              </label>
            </div>
          </article>
        ))}
      </div>

      <div className="section-card">
        <h3>📝 Course Completion Order</h3>
        <ol>
          <li><strong>TikTok Creative Planning</strong> → 1 TikTok brief</li>
          <li><strong>HubSpot Content Marketing</strong> → Content plan</li>
          <li><strong>HubSpot Social Media Marketing</strong> → Customer persona & goal</li>
          <li><strong>Meta Blueprint Creative Strategy</strong> → Ad test plan</li>
          <li><strong>Google Ads Creative Certification</strong> → 3 YouTube scripts</li>
          <li><strong>Google Analytics Academy</strong> → 1-page funnel report</li>
        </ol>
        <p className="note">💡 Make the deliverable immediately after each course — it locks in learning and builds your portfolio.</p>
      </div>
    </div>
  );
};

export default Courses;