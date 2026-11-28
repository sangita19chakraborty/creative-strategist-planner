import React from 'react';
import { ROLE_INFO } from '../data/plannerData';

const Role = () => {
  const creativeStrategyLoop = [
    { step: 1, title: "Research & Swipe File", desc: "Collect winning ads, analyze patterns" },
    { step: 2, title: "Insight Mining", desc: "Find buyer truths from reviews, comments, data" },
    { step: 3, title: "Angle Development", desc: "Turn insights into 3+ distinct arguments" },
    { step: 4, title: "Hook Writing", desc: "3 hooks per angle with first-frame visuals" },
    { step: 5, title: "Brief & Storyboard", desc: "One-page brief + visual storyboard for creators" },
    { step: 6, title: "Test & Iterate", desc: "Launch, measure, learn, scale or kill" }
  ];

  return (
    <div className="tab-content role">
      <header className="content-header">
        <h2>🎯 The Role</h2>
        <p className="tagline">Understand what a Creative Strategist does and what employers want</p>
      </header>

      <div className="section-card">
        <h3>What You Do</h3>
        <p className="role-description">{ROLE_INFO.description}</p>
        <p><strong>Focus:</strong> {ROLE_INFO.focus}</p>
        <p><strong>Distinction:</strong> {ROLE_INFO.distinction}</p>
      </div>

      <div className="section-card">
        <h3>Creative Strategy Loop (6 Steps)</h3>
        <div className="loop-steps">
          {creativeStrategyLoop.map(step => (
            <div key={step.step} className="loop-step">
              <div className="step-number">{step.step}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-grid">
        <section className="section-card">
          <h3>🏢 What Employers Ask For</h3>
          {ROLE_INFO.employerExpectations.map((exp, i) => (
            <div key={i} className="employer-card">
              <strong>{exp.company}</strong>
              <p>{exp.requirements}</p>
            </div>
          ))}
        </section>

        <section className="section-card">
          <h3>🔍 Search Keywords</h3>
          <p>Use these terms on LinkedIn, Wanted, KOWORK, Wellfound:</p>
          <div className="keyword-tags">
            {ROLE_INFO.searchTerms.map((term, i) => (
              <span key={i} className="keyword-tag">{term}</span>
            ))}
          </div>
          <button className="btn secondary" onClick={() => {
            navigator.clipboard.writeText(ROLE_INFO.searchTerms.join(', '));
            alert('Keywords copied to clipboard!');
          }}>
            📋 Copy All Keywords
          </button>
        </section>
      </div>

      <div className="section-card">
        <h3>📋 Your Week 1 Tasks (from PDF)</h3>
        <ul className="task-list">
          <li>☐ Read the two role articles (Week 1 in Courses)</li>
          <li>☐ Save 10 job posts</li>
          <li>☐ Take TikTok Creative Planning course</li>
          <li>☐ Save and tag your first 20 ads</li>
        </ul>
      </div>
    </div>
  );
};

export default Role;