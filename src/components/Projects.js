import React, { useState, useEffect } from 'react';
import { PROJECTS, BRIEF_TEMPLATE, TEST_LOG_COLUMNS } from '../data/plannerData';

const STORAGE_KEY = 'creative-strategist-projects';

const Projects = () => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return PROJECTS;
      }
    }
    return PROJECTS;
  });

  const [showTemplate, setShowTemplate] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const toggleProject = (id) => {
    setProjects(prev => prev.map(p =>
      p.id === id ? { ...p, completed: !p.completed } : p
    ));
  };

  const copyTemplate = (template) => {
    navigator.clipboard.writeText(template);
    alert('Template copied to clipboard!');
  };

  return (
    <div className="tab-content projects">
      <header className="content-header">
        <h2>🛠️ Portfolio Projects</h2>
        <p className="tagline">Start applying after projects 1 and 2, then keep adding 3 and 4. Build one portfolio page with 3–4 case studies.</p>
      </header>

      <div className="section-card honesty-rules">
        <h3>⚠️ Keep It Honest</h3>
        <ul>
          <li>Label unpaid brand work <strong>"concept project, not affiliated"</strong></li>
          <li>Never present practice numbers as real results</li>
          <li>Posts without paid ads are not controlled tests — call results <strong>directional</strong> (a hint, not proof)</li>
          <li>Ask partners before showing data from paid or barter collaborations</li>
          <li>For projects 3 & 4, post on @sani.seoulscapes or a test account; write Project 4 hooks in English and Hindi</li>
          <li>If you prefer sports roles, repeat project 2 for a motorsport brand</li>
        </ul>
      </div>

      <div className="projects-grid">
        {projects.map(project => (
          <article key={project.id} className={`project-card ${project.completed ? 'completed' : ''}`}>
            <div className="project-header">
              <h3>{project.title}</h3>
              <span className="project-phase">{project.phase}</span>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-deliverable">
              <strong>Deliverable:</strong> {project.deliverable}
            </div>

            <div className="project-actions">
              <button
                className="btn secondary"
                onClick={() => setShowTemplate(project.template)}
              >
                📋 View {project.template === 'brief_template' ? 'Brief' : 'Test Log'} Template
              </button>
              <label className="completion-toggle">
                <input
                  type="checkbox"
                  checked={project.completed}
                  onChange={() => toggleProject(project.id)}
                />
                <span>Mark Complete</span>
              </label>
            </div>
          </article>
        ))}
      </div>

      {/* Template Modals */}
      {showTemplate === 'brief_template' && (
        <div className="modal-overlay" onClick={() => setShowTemplate(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowTemplate(null)}>×</button>
            <h3>One-Page Brief Template</h3>
            <p>Copy this into a doc for each brief:</p>
            <div className="template-content">
              {BRIEF_TEMPLATE.map((field, i) => (
                <div key={i} className="template-field">
                  <strong>{field.field}:</strong> {field.prompt}
                </div>
              ))}
            </div>
            <button className="btn primary" onClick={() => copyTemplate(
              BRIEF_TEMPLATE.map(f => `${f.field}: ${f.prompt}`).join('\n\n')
            )}>
              📋 Copy Template
            </button>
          </div>
        </div>
      )}

      {showTemplate === 'test_log_columns' && (
        <div className="modal-overlay" onClick={() => setShowTemplate(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowTemplate(null)}>×</button>
            <h3>Test Log Columns</h3>
            <p>Copy this line into a spreadsheet (Google Sheets / Excel):</p>
            <div className="template-content code-block">
              {TEST_LOG_COLUMNS}
            </div>
            <button className="btn primary" onClick={() => copyTemplate(TEST_LOG_COLUMNS)}>
              📋 Copy Columns
            </button>
            <p className="note">Columns: test_id, date, platform, angle, hook, variable_changed, views, hook_rate, hold_rate, saves, shares, clicks, learning, next_action</p>
          </div>
        </div>
      )}

      <div className="section-card">
        <h3>📋 Case Study Structure (for Portfolio)</h3>
        <ol>
          <li>Goal & metric</li>
          <li>Audience & awareness stage</li>
          <li>Insight & angle</li>
          <li>Hooks (3) with first-frame visuals</li>
          <li>Script & storyboard</li>
          <li>Test plan & results</li>
          <li>Learning & next steps</li>
        </ol>
        <p className="note">A recruiter should follow each case study in <strong>2 minutes</strong>.</p>
      </div>
    </div>
  );
};

export default Projects;