import React, { useState } from 'react';
import { LEARNING_THEORIES, AD_METRICS, BOOKS, ARTICLES } from '../data/plannerData';

const Learn = () => {
  const [activeTheory, setActiveTheory] = useState(null);

  return (
    <div className="tab-content learn">
      <header className="content-header">
        <h2>📚 Learn</h2>
        <p className="tagline">Core theories, frameworks, and concepts — start with what the buyer knows and what the numbers say</p>
      </header>

      <div className="section-card">
        <h3>🎯 Core Learning Principle</h3>
        <p><strong>Start with two things:</strong> what the buyer knows, and what the numbers say.</p>
      </div>

      <div className="section-card">
        <h3>🧠 Theories & Frameworks</h3>
        <div className="theory-accordion">
          {LEARNING_THEORIES.map(theory => (
            <div key={theory.id} className="accordion-item">
              <button
                className="accordion-header"
                onClick={() => setActiveTheory(activeTheory === theory.id ? null : theory.id)}
              >
                <span>{theory.title}</span>
                <span className="accordion-icon">
                  {activeTheory === theory.id ? '▲' : '▼'}
                </span>
              </button>
              {activeTheory === theory.id && (
                <div className="accordion-content">
                  <p>{theory.description}</p>
                  {theory.practice && <p><strong>Practice:</strong> {theory.practice}</p>}
                  {theory.keyConcept && <p><strong>Key Concept:</strong> {theory.keyConcept}</p>}
                  {theory.keyPrinciple && <p><strong>Key Principle:</strong> {theory.keyPrinciple}</p>}
                  {theory.frameworks && (
                    <div>
                      <strong>Frameworks:</strong>
                      <ul>
                        {theory.frameworks.map((fw, i) => (
                          <li key={i}><strong>{fw.name}:</strong> {fw.steps.join(' → ')}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {theory.stages && (
                    <div>
                      <strong>Stages:</strong>
                      <ul>
                        {theory.stages.map((stage, i) => (
                          <li key={i}>{stage.stage}: {stage.description}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {theory.principles && (
                    <div>
                      <strong>Principles:</strong>
                      <ul>
                        {theory.principles.map((p, i) => <li key={i}>{p}</li>)}
                      </ul>
                    </div>
                  )}
                  {theory.resources && (
                    <div>
                      <strong>Resources:</strong>
                      <ul>
                        {theory.resources.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                  )}
                  {theory.resource && <p><strong>Resource:</strong> {theory.resource}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="section-card">
        <h3>📊 Ad Metrics (Practice Numbers)</h3>
        <p>Teams define hook and hold rate differently — ask which version an employer uses.</p>
        <table className="metrics-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Definition</th>
              <th>Practice Target</th>
            </tr>
          </thead>
          <tbody>
            {AD_METRICS.map(metric => (
              <tr key={metric.name}>
                <td>{metric.name}</td>
                <td>{metric.definition}</td>
                <td><strong>{metric.practiceNumber}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-grid">
        <section className="section-card">
          <h3>📖 Books (Reading Schedule)</h3>
          <p>Most are paid — try a library first.</p>
          <ul className="book-list">
            {BOOKS.map((book, i) => (
              <li key={i} className={`priority-${book.priority.toLowerCase()}`}>
                <strong>Weeks {book.weeks}:</strong> <em>{book.title}</em> by {book.author}
                <br />
                <small>Focus: {book.focus} • Priority: {book.priority}</small>
              </li>
            ))}
          </ul>
        </section>

        <section className="section-card">
          <h3>📰 Articles (By Week)</h3>
          <ul className="article-list">
            {ARTICLES.map((article, i) => (
              <li key={i}>
                <strong>Week {article.week}:</strong> {article.title}
                <br />
                <small>Source: {article.source}</small>
                {article.note && <> <br /> <small className="note">{article.note}</small> </>}
                {article.url && article.url !== '#' && (
                  <a href={article.url} target="_blank" rel="noopener noreferrer">🔗 Read</a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="section-card">
        <h3>💡 Later Reading (Deepen Your Knowledge)</h3>
        <ul>
          <li><strong>Ogilvy on Advertising</strong> (David Ogilvy) — Classic ad wisdom</li>
          <li><strong>Influence</strong> (Robert Cialdini) — Persuasion principles</li>
          <li><strong>Made to Stick</strong> (Chip & Dan Heath) — Memorable ideas</li>
          <li><strong>Thinking, Fast and Slow</strong> (Daniel Kahneman) — Cognitive biases</li>
        </ul>
      </div>
    </div>
  );
};

export default Learn;