import React, { useState, useEffect } from 'react';
import { ROLE_INFO, COURSES, PROJECTS, WEEKLY_PLAN, JOB_SEARCH_KEYWORDS, LEARNING_THEORIES, BOOKS, ARTICLES, TOOLS } from '../data/plannerData';

const STORAGE_KEYS = {
  skills: 'creative-strategist-skills',
  courses: 'creative-strategist-courses',
  projects: 'creative-strategist-projects',
  planner: 'creative-strategist-planner-tasks',
  apply: 'creative-strategist-apply'
};

const Overview = () => {
  const [toast, setToast] = useState(null);

  const totalCourses = COURSES.length;
  const totalProjects = PROJECTS.length;
  const totalWeeks = WEEKLY_PLAN.reduce((acc, phase) => acc + phase.weeks.length, 0);

  // Read completed counts from localStorage
  const [completedCounts, setCompletedCounts] = useState({
    courses: 0,
    projects: 0,
    skills: 0,
    tasks: 0
  });

  useEffect(() => {
    try {
      const coursesData = JSON.parse(localStorage.getItem(STORAGE_KEYS.courses) || '[]');
      const projectsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.projects) || '[]');
      const skillsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.skills) || '[]');
      const plannerData = JSON.parse(localStorage.getItem(STORAGE_KEYS.planner) || '{}');

      setCompletedCounts({
        courses: coursesData.filter(c => c.completed).length,
        projects: projectsData.filter(p => p.completed).length,
        skills: skillsData.reduce((acc, cat) => acc + cat.skills.filter(s => s.learned).length, 0),
        tasks: Object.values(plannerData).filter(Boolean).length
      });
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const downloadPlannerPDF = () => {
    const lines = [
      'CREATIVE STRATEGIST PLANNER',
      '12-Week Path to Junior Creative Strategist Role',
      '==================================================\n',
      'TARGET ROLE',
      ROLE_INFO.description,
      `Focus: ${ROLE_INFO.focus}`,
      `Distinction: ${ROLE_INFO.distinction}\n`,
      'SEARCH KEYWORDS:',
      JOB_SEARCH_KEYWORDS.join(', '),
      '\n',
      'COURSES (6)',
      ...COURSES.map(c => `  Week ${c.week}: ${c.name} (${c.platform}) - ${c.time}, ${c.cost} → Deliverable: ${c.deliverable}`),
      '\n',
      'BOOKS',
      ...BOOKS.map(b => `  Weeks ${b.weeks}: ${b.title} by ${b.author} (${b.focus})`),
      '\n',
      'THEORIES & FRAMEWORKS',
      ...LEARNING_THEORIES.map(t => `  ${t.title}: ${t.description}`),
      '\n',
      'PROJECTS (4)',
      ...PROJECTS.map(p => `  ${p.title} (${p.phase}): ${p.deliverable}`),
      '\n',
      'WEEKLY PLAN (12 WEEKS)',
      ...WEEKLY_PLAN.flatMap(phase => [
        `\n${phase.phase}`,
        ...phase.weeks.map(w => [
          `  Week ${w.week} (${w.date}): ${w.focus}`,
          ...w.tasks.map(t => `    ☐ ${t}`)
        ]).flat()
      ]),
      '\n',
      'TOOLS',
      ...TOOLS.map(t => `  ${t.name}: ${t.use} — Watch out: ${t.watchout}`),
      '\n',
      'APPLICATION CHECKLIST',
      '  ☐ Portfolio headline: "Creative strategist | short-form video and K-beauty | multilingual"',
      '  ☐ Portfolio link at top of résumé and LinkedIn',
      '  ☐ Résumé bullets: action, work, result with provable numbers',
      '  ☐ Teardown for each priority company: 3 observations + 2 ad ideas',
      '  ☐ Search in English and Korean on LinkedIn, Wanted, KOWORK',
      '  ☐ Check Korean level and visa requirements first',
      '  ☐ Track: company, role, date sent, follow-up, reply',
      '\n',
      'INTERVIEW QUESTIONS TO PREPARE',
      '  1. Walk us through an ad you like → Audience, awareness stage, hook, angle, proof, test idea',
      '  2. Low hook rate? → Change opening, keep rest, set metric',
      '  3. Many clicks, few sales? → Check offer, landing page, price, message match',
      '  4. How do you brief a creator? → One message, required proof, freedom of delivery, examples',
      '  5. How do you use AI? → Faster research/drafts, checked by you',
      '  6. Why you? → Content practice, market entry work, languages with examples',
      '  7. Take-home task → State assumptions, 3 angles, end with test plan',
      '\n',
      `Generated: ${new Date().toLocaleDateString()}`,
      'Progress: ' + Object.entries(completedCounts).map(([k,v]) => `${k}: ${v}`).join(', ')
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `creative-strategist-planner-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📥 Planner downloaded as .txt (print to PDF from browser)');
  };

  const exportProgressCSV = () => {
    try {
      const coursesData = JSON.parse(localStorage.getItem(STORAGE_KEYS.courses) || '[]');
      const projectsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.projects) || '[]');
      const skillsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.skills) || '[]');
      const plannerData = JSON.parse(localStorage.getItem(STORAGE_KEYS.planner) || '{}');
      const applyData = JSON.parse(localStorage.getItem(STORAGE_KEYS.apply) || '{}');

      const rows = [
        ['Category', 'Item', 'Completed', 'Details'],
        ...COURSES.map(c => {
          const saved = coursesData.find(x => x.id === c.id);
          return ['Course', c.name, saved?.completed ? 'Yes' : 'No', `Week ${c.week}, ${c.deliverable}`];
        }),
        ...PROJECTS.map(p => {
          const saved = projectsData.find(x => x.id === p.id);
          return ['Project', p.title, saved?.completed ? 'Yes' : 'No', p.phase];
        }),
        ...skillsData.flatMap(cat => cat.skills.map(s =>
          ['Skill', s.name, s.learned ? 'Yes' : 'No', `${cat.category} • ${s.priority} priority`]
        )),
        ...Object.entries(plannerData).map(([key, done]) => {
          const [pIdx, wIdx, tIdx] = key.split('-').map(Number);
          if (WEEKLY_PLAN[pIdx] && WEEKLY_PLAN[pIdx].weeks[wIdx] && WEEKLY_PLAN[pIdx].weeks[wIdx].tasks[tIdx]) {
            return ['Task', WEEKLY_PLAN[pIdx].weeks[wIdx].tasks[tIdx], done ? 'Yes' : 'No', `Phase ${pIdx+1} Week ${wIdx+1}`];
          }
          return ['Task', key, done ? 'Yes' : 'No', ''];
        }),
        ...(applyData.checklist || []).map(item =>
          ['Application', item.item, item.done ? 'Yes' : 'No', '']
        )
      ];

      const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `creative-strategist-progress-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('📊 Progress exported as CSV');
    } catch (e) {
      showToast('❌ Export failed - no progress data found');
    }
  };

  const copyJobKeywords = () => {
    navigator.clipboard.writeText(JOB_SEARCH_KEYWORDS.join(', '));
    showToast('🔗 Job search keywords copied to clipboard!');
  };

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
            <span className="stat-value">{completedCounts.courses}/{totalCourses}</span>
            <span className="stat-label">Courses Done</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🛠️</span>
          <div className="stat-info">
            <span className="stat-value">{completedCounts.projects}/{totalProjects}</span>
            <span className="stat-label">Projects Done</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🗺️</span>
          <div className="stat-info">
            <span className="stat-value">{completedCounts.skills}</span>
            <span className="stat-label">Skills Learned</span>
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
          <button className="btn primary" onClick={downloadPlannerPDF}>
            📥 Download Planner (Text/PDF)
          </button>
          <button className="btn secondary" onClick={exportProgressCSV}>
            📊 Export Progress CSV
          </button>
          <button className="btn secondary" onClick={copyJobKeywords}>
            🔗 Copy Job Search Keywords
          </button>
        </div>
      </div>

      {toast && (
        <div className="toast">{toast}</div>
      )}
    </div>
  );
};

export default Overview;