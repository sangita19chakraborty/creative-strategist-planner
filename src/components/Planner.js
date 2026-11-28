import React, { useState, useEffect } from 'react';
import { WEEKLY_PLAN } from '../data/plannerData';

const STORAGE_KEY = 'creative-strategist-planner-tasks';

const Planner = () => {
  const [taskStates, setTaskStates] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {};
      }
    }
    return {};
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(taskStates));
  }, [taskStates]);

  const toggleTask = (phaseIndex, weekIndex, taskIndex) => {
    const key = `${phaseIndex}-${weekIndex}-${taskIndex}`;
    setTaskStates(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getPhaseProgress = (phaseIndex) => {
    let total = 0, done = 0;
    WEEKLY_PLAN[phaseIndex].weeks.forEach((week, wIdx) => {
      week.tasks.forEach((_, tIdx) => {
        total++;
        if (taskStates[`${phaseIndex}-${wIdx}-${tIdx}`]) done++;
      });
    });
    return { total, done, percent: total ? Math.round((done/total)*100) : 0 };
  };

  const totalTasks = WEEKLY_PLAN.reduce((acc, phase, pIdx) =>
    acc + phase.weeks.reduce((wAcc, week) => wAcc + week.tasks.length, 0), 0);
  const completedTasks = Object.values(taskStates).filter(Boolean).length;

  return (
    <div className="tab-content planner">
      <header className="content-header">
        <h2>📅 12-Week Planner</h2>
        <p className="tagline">Nov 30, 2026 – Feb 21, 2027 • ~10 hours/week • Start applying in Week 7</p>
      </header>

      <div className="progress-summary">
        <span>{completedTasks}/{totalTasks} tasks done ({Math.round((completedTasks/totalTasks)*100)}%)</span>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(completedTasks/totalTasks)*100}%` }}></div>
        </div>
      </div>

      {WEEKLY_PLAN.map((phase, pIdx) => {
        const progress = getPhaseProgress(pIdx);
        return (
          <section key={pIdx} className="section-card phase-section">
            <div className="phase-header">
              <h3>{phase.phase}</h3>
              <span className="phase-progress">{progress.done}/{progress.total} ({progress.percent}%)</span>
            </div>

            <div className="weeks-grid">
              {phase.weeks.map((week, wIdx) => (
                <article key={wIdx} className="week-card">
                  <div className="week-header">
                    <span className="week-label">Week {week.week}</span>
                    <span className="week-date">{week.date}</span>
                  </div>
                  <p className="week-focus">{week.focus}</p>
                  <ul className="task-list">
                    {week.tasks.map((task, tIdx) => {
                      const key = `${pIdx}-${wIdx}-${tIdx}`;
                      const done = taskStates[key];
                      return (
                        <li key={tIdx} className={done ? 'completed' : ''}>
                          <label>
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => toggleTask(pIdx, wIdx, tIdx)}
                            />
                            <span>{task}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <div className="section-card">
        <h3>📋 Weekly Rhythm (Every Week)</h3>
        <ul className="rhythm-list">
          <li><strong>Mon:</strong> Plan week + review metrics</li>
          <li><strong>Tue-Wed:</strong> Learning (courses, books, theory)</li>
          <li><strong>Thu:</strong> Swipe file + ad tagging (10-15 ads)</li>
          <li><strong>Fri:</strong> Project work (briefs, scripts, production)</li>
          <li><strong>Sat:</strong> Applications + networking (5/week from Week 7)</li>
          <li><strong>Sun:</strong> Review + rest</li>
        </ul>
      </div>
    </div>
  );
};

export default Planner;