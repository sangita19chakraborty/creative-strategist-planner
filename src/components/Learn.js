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

      <div className="section-card">
        <h3>🌍 Cultural Insights by Market</h3>
        <p className="note">Essential context for adapting creative across markets — use these in your briefs and hooks</p>

        <div className="cultural-insights">
          <div className="culture-card">
            <h4>🇮🇳 India Market Nuances</h4>
            <ul>
              <li><strong>Price sensitivity:</strong> "Value for money" > "Premium" — show price anchor early</li>
              <li><strong>Climate framing:</strong> Humidity, pollution, heat, monsoon — not "seasons" but "conditions"</li>
              <li><strong>Ingredient literacy:</strong> Rising — % claims, clinical studies, "dermatologist tested" matter</li>
              <li><strong>Trust signals:</strong> Nykaa/Flipkart badges, COD availability, "Made in Korea/India" origin</li>
              <li><strong>Language:</strong> Hinglish dominates digital — pure Hindi feels formal, pure English feels distant</li>
              <li><strong>Festivals = sales peaks:</strong> Diwali, Holi, Eid, Raksha Bandhan, regional (Onam, Pongal, Bihu)</li>
              <li><strong>Quick commerce:</strong> Blinkit/Zepto/Instamart — "10-min delivery" changes purchase urgency</li>
              <li><strong>Skin concerns:</strong> Pigmentation > anti-aging, oil control > hydration, "glass skin" = aspirational</li>
            </ul>
          </div>

          <div className="culture-card">
            <h4>🇰🇷 Korea → India Adaptation</h4>
            <ul>
              <li><strong>Don't translate — transpose:</strong> Korean "glass skin" → Indian "radiant despite humidity"</li>
              <li><strong>Routine length:</strong> 10-step → 3-step "essentials" (cleanse, treat, protect)</li>
              <li><strong>Texture preference:</strong> Heavy creams fail — gels, essences, light emulsions win</li>
              <li><strong>Sun care:</strong> SPF 50+ PA++++ non-negotiable — indoor + outdoor messaging</li>
              <li><strong>Influencer tier:</strong> Micro (10-50k) > macro for trust; dermatologist collabs = gold standard</li>
              <li><strong>Regulatory:</strong> CDSCO approval, ingredient restrictions (hydroquinone, etc.)</li>
            </ul>
          </div>

          <div className="culture-card">
            <h4>🏏 India Sports/Performance Culture</h4>
            <ul>
              <li><strong>Cricket = religion:</strong> IPL window (Mar-May) = peak ad spend, cricket metaphors work</li>
              <li><strong>Running boom:</strong> Marathon finishers up 300% since 2019 — community > solo</li>
              <li><strong>Gym culture:</strong> "Gains" aesthetic + functional fitness hybrid</li>
              <li><strong>Vernacular hooks:</strong> "Dum laga ke" (give it your all), "Chalaang lagao" (take the leap)</li>
              <li><strong>Price anchor:</strong> Imported = premium but "Indian engineered for Indian conditions" wins</li>
            </ul>
          </div>

          <div className="culture-card">
            <h4>🏎️ Global Motorsports Audience</h4>
            <ul>
              <li><strong>Engineering porn:</strong> Specs, tolerances, telemetry, CFD — show the data</li>
              <li><strong>Drive to Survive effect:</strong> New fans = personality-driven, behind-access hungry</li>
              <li><strong>Sim racing bridge:</strong> iRacing/Assetto Corsa → real track — hybrid audience</li>
              <li><strong>Collectibles:</strong> Die-cast, team merch, limited drops — scarcity drives action</li>
              <li><strong>Technical credibility:</strong> "Developed with F1 tech" > "Inspired by F1"</li>
            </ul>
          </div>

          <div className="culture-card">
            <h4>🚀 SaaS/Dev Tools (Global Remote)</h4>
            <ul>
              <li><strong>Developer-first:</strong> Show code, not marketing copy — "Here's the API response"</li>
              <li><strong>Time-to-value:</strong> "Hello world in 3 minutes" beats feature lists</li>
              <li><strong>Community proof:</strong> GitHub stars, Discord activity, PR merge rate</li>
              <li><strong>Pricing transparency:</strong> Public pricing, generous free tier, no "contact sales"</li>
              <li><strong>Integration-first:</strong> "Works with your stack" — show Vercel, GitHub, Slack logos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;