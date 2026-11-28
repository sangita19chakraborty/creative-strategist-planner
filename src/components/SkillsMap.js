import React, { useState, useEffect } from 'react';
import { SKILLS_MAP } from '../data/plannerData';

const STORAGE_KEY = 'creative-strategist-skills';

const SkillsMap = () => {
  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return SKILLS_MAP;
      }
    }
    return SKILLS_MAP;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
  }, [skills]);

  const toggleSkill = (categoryIndex, skillIndex) => {
    setSkills(prev => prev.map((cat, ci) =>
      ci === categoryIndex
        ? { ...cat, skills: cat.skills.map((s, si) =>
            si === skillIndex ? { ...s, learned: !s.learned } : s
          )}
        : cat
    ));
  };

  const getProgress = () => {
    let total = 0, learned = 0;
    skills.forEach(cat => {
      cat.skills.forEach(s => {
        total++;
        if (s.learned) learned++;
      });
    });
    return { total, learned, percent: total ? Math.round((learned / total) * 100) : 0 };
  };

  const { total, learned, percent } = getProgress();

  const priorityColors = {
    High: '#ef4444',
    Medium: '#f59e0b',
    Low: '#22c55e'
  };

  return (
    <div className="tab-content skills">
      <header className="content-header">
        <h2>🗺️ Skills Map</h2>
        <p className="tagline">3 priority levels • Track your progress • Order assumes your gaps</p>
      </header>

      <div className="progress-bar-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>
        <span className="progress-text">{learned}/{total} skills learned ({percent}%)</span>
      </div>

      {skills.map((category, catIndex) => (
        <section key={category.category} className="section-card skill-category">
          <div className="category-header">
            <h3>{category.category}</h3>
            <span className="skill-count">
              {category.skills.filter(s => s.learned).length}/{category.skills.length}
            </span>
          </div>
          <ul className="skills-list">
            {category.skills.map((skill, skillIndex) => (
              <li key={skill.name} className={`skill-item ${skill.learned ? 'learned' : ''}`}>
                <label className="skill-label">
                  <input
                    type="checkbox"
                    checked={skill.learned}
                    onChange={() => toggleSkill(catIndex, skillIndex)}
                  />
                  <span className="skill-name">{skill.name}</span>
                  <span
                    className="skill-priority"
                    style={{ backgroundColor: priorityColors[skill.priority] }}
                  >
                    {skill.priority}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="section-card">
        <h3>💡 How to Use This</h3>
        <ul>
          <li>Priority order assumes your gaps — reorder where you already feel strong</li>
          <li>Check off as you complete each learning module</li>
          <li>Progress saves automatically in your browser</li>
          <li>Focus on <strong>High</strong> priority first, then Medium, then Low</li>
        </ul>
      </div>
    </div>
  );
};

export default SkillsMap;