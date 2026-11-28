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
  const [expandedProject, setExpandedProject] = useState(null);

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

  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied!`);
  };

  return (
    <div className="tab-content projects">
      <header className="content-header">
        <h2>🛠️ Portfolio Projects</h2>
        <p className="tagline">Start applying after Projects 1-2, keep adding 3-4. Build one portfolio page with 3-4 case studies a recruiter can follow in 2 minutes.</p>
      </header>

      <div className="section-card honesty-rules">
        <h3>⚠️ Keep It Honest</h3>
        <ul>
          <li>Label unpaid brand work <strong>"concept project, not affiliated"</strong></li>
          <li>Never present practice numbers as real results</li>
          <li>Posts without paid ads are not controlled tests — call results <strong>directional</strong> (a hint, not proof)</li>
          <li>Ask partners before showing data from paid or barter collaborations</li>
          <li>For India-focused projects: write hooks in English + Hindi/Hinglish</li>
          <li>For motorsports: demonstrate engineering credibility + lifestyle crossover</li>
        </ul>
      </div>

      <div className="projects-grid">
        {PROJECTS.map(project => (
          <article key={project.id} className={`project-card ${project.completed ? 'completed' : ''}`}>
            <div className="project-header">
              <h3>{project.title}</h3>
              <span className="project-phase">{project.phase}</span>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-deliverable">
              <strong>Deliverable:</strong> {project.deliverable}
            </div>

            {/* Case Studies Preview for Project 1 */}
            {project.caseStudies && (
              <div className="case-studies-preview">
                <h4>📋 Industry Case Studies to Build</h4>
                {project.caseStudies.map((cs, i) => (
                  <div key={i} className="case-study-item">
                    <strong>{cs.industry}</strong>
                    <div className="cs-brands">Target brands: {cs.brands.join(', ')}</div>
                    <div className="cs-angle">Angle: {cs.angle}</div>
                    <div className="cs-sources">Research: {cs.researchSources.join(' • ')}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Briefs Detail for Project 2 */}
            {project.briefs && (
              <div className="briefs-preview">
                <h4>📝 Three Briefs to Write</h4>
                {project.briefs.map((brief, i) => (
                  <div key={i} className="brief-item">
                    <strong>{brief.title}</strong>
                    <div className="brief-scenario">{brief.scenario}</div>
                    <div className="brief-goal"><strong>Goal:</strong> {brief.goal}</div>
                    <div className="brief-audience"><strong>Audience:</strong> {brief.audience}</div>
                    <div className="brief-insight"><strong>Insight:</strong> {brief.insight}</div>
                    <div className="brief-angles">
                      <strong>3 Angles:</strong>
                      <ul>{brief.angles.map((a, ai) => <li key={ai}>{a}</li>)}</ul>
                    </div>
                    <div className="brief-hooks">
                      <strong>3 Hooks:</strong>
                      <ul>{brief.hooks.map((h, hi) => <li key={hi}>{h}</li>)}</ul>
                    </div>
                    <div className="brief-deliverables">
                      <strong>Deliverables:</strong> {brief.deliverables.join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Test Plan for Project 3 */}
            {project.testPlan && (
              <div className="test-plan-preview">
                <h4>🧪 Test Execution Plan</h4>
                <p><strong>Structure:</strong> {project.testPlan.structure}</p>
                <div className="test-production">
                  <strong>Production:</strong>
                  <ul>{project.testPlan.production.map((p, i) => <li key={i}>{p}</li>)}</ul>
                </div>
                <div className="test-logging">
                  <strong>Logging:</strong> {project.testPlan.logging}
                </div>
                <div className="test-budget">
                  <strong>Budget:</strong> {project.testPlan.budget}
                </div>
                <div className="test-analysis">
                  <strong>Analysis:</strong> {project.testPlan.analysis}
                </div>
              </div>
            )}

            {/* Case Study Structure for Project 4 */}
            {project.caseStudyStructure && (
              <div className="case-study-structure-preview">
                <h4>📄 Case Study Structure (5 pages each)</h4>
                <ol>{project.caseStudyStructure.map((s, i) => <li key={i}>{s}</li>)}</ol>
                <h4>🌐 Portfolio Site Options</h4>
                <ul>
                  {project.portfolioSites.map((site, i) => (
                    <li key={i}><strong>{site.name}</strong> — {site.note} <a href={site.url} target="_blank" rel="noopener noreferrer">→</a></li>
                  ))}
                </ul>
              </div>
            )}

            <div className="project-actions">
              <button
                className="btn secondary"
                onClick={() => setShowTemplate(project.template)}
              >
                📋 View {project.template === 'brief_template' ? 'Brief' : 'Test Log'} Template
              </button>
              <button
                className={expandedProject === project.id ? 'btn secondary' : 'btn secondary'}
                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
              >
                {expandedProject === project.id ? '🔼 Collapse' : '🔽 Expand Details'}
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

      <div className="section-card">
        <h3>🎯 Additional Project Ideas (Pick Based on Target Role)</h3>
        <div className="extra-projects">
          <div className="extra-project">
            <h4>🏏 Cricket/Performance Sports (India)</h4>
            <ul>
              <li><strong>IPL team merch drop:</strong> Pre-launch hype → scarcity → community content</li>
              <li><strong>Running app (e.g., Runna/Strava) India launch:</strong> Vernacular coaching, local race calendar</li>
              <li><strong>Protein/supplement brand (e.g., Optimum Nutrition India):</strong> Trust via batch testing + creator proof</li>
            </ul>
          </div>
          <div className="extra-project">
            <h4>🏎️ Motorsports/Engineering (Global)</h4>
            <ul>
              <li><strong>Sim racing gear (Fanatec/Moza):</strong> Specs-driven creative → engineering credibility</li>
              <li><strong>F1 team academy recruitment:</strong> STEM student targeting via Discord/Reddit</li>
              <li><strong>Tire/brake component brand (Brembo/Pirelli):</strong> Track day content → street cred</li>
            </ul>
          </div>
          <div className="extra-project">
            <h4>💄 Beauty/Wellness (Global + India)</h4>
            <ul>
              <li><strong>K-Beauty → Middle East (GCC):</strong> Halal certification + humidity framing</li>
              <li><strong>Indian Ayurveda brand → US/UK:</strong> Clinical validation + heritage storytelling</li>
              <li><strong>Men's grooming (Bombay Shaving Co, Ustraa):</strong> Behavioral change + routine building</li>
            </ul>
          </div>
          <div className="extra-project">
            <h4>🚀 Tech/SaaS (Worldwide)</h4>
            <ul>
              <li><strong>Dev tool (Vercel, Linear, PostHog):</strong> Developer-first, spec-driven, community-led</li>
              <li><strong>Creator economy tool (Patreon, Kajabi):</strong> Revenue proof + time-saving angle</li>
              <li><strong>AI productivity app:</strong> Demo-heavy, workflow integration, trust via privacy</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;