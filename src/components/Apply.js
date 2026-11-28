import React, { useState, useEffect } from 'react';
import { APPLY_GUIDE, JOB_SEARCH_KEYWORDS, K_BEAUTY_BRANDS, INDIA_BEAUTY_BRANDS, INDIA_SPORTS_BRANDS, GLOBAL_MOTORSPORTS_BRANDS, GLOBAL_SAAS_CREATIVE_BRANDS } from '../data/plannerData';

const STORAGE_KEY = 'creative-strategist-apply';

const Apply = () => {
  const [applyData, setApplyData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return { checklist: APPLY_GUIDE.applicationChecklist.map(c => ({ ...c })) };
      }
    }
    return { checklist: APPLY_GUIDE.applicationChecklist.map(c => ({ ...c })) };
  });

  const [copiedMessage, setCopiedMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applyData));
  }, [applyData]);

  const toggleChecklist = (index) => {
    setApplyData(prev => ({
      ...prev,
      checklist: prev.checklist.map((item, i) =>
        i === index ? { ...item, done: !item.done } : item
      )
    }));
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedMessage(label);
    setTimeout(() => setCopiedMessage(null), 2000);
  };

  const doneCount = applyData.checklist.filter(c => c.done).length;
  const totalCount = applyData.checklist.length;

  return (
    <div className="tab-content apply">
      <header className="content-header">
        <h2>🚀 Apply & Get Hired</h2>
        <p className="tagline">Build one portfolio page with 3–4 case studies a recruiter can follow in 2 minutes</p>
      </header>

      {/* Portfolio Headline */}
      <div className="section-card portfolio-headline">
        <h3>📌 Your Portfolio Headline</h3>
        <div className="headline-box">
          <code>{APPLY_GUIDE.portfolio.headline}</code>
          <button className="btn secondary" onClick={() => copyToClipboard(APPLY_GUIDE.portfolio.headline, 'Headline copied!')}>
            📋 Copy
          </button>
        </div>
        <p className="note">Put this at the top of your résumé and LinkedIn</p>
      </div>

      {/* Application Checklist */}
      <div className="section-card">
        <div className="section-header">
          <h3>✅ Application Checklist</h3>
          <span className="progress-text">{doneCount}/{totalCount} done</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(doneCount/totalCount)*100}%` }}></div>
        </div>
        <ul className="checklist">
          {applyData.checklist.map((item, i) => (
            <li key={i} className={item.done ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleChecklist(i)}
                />
                <span>{item.item}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Outreach Message */}
      <div className="section-card">
        <h3>💬 Cold Outreach Message</h3>
        <div className="message-template">
          <p>{APPLY_GUIDE.outreachMessage}</p>
          <button className="btn secondary" onClick={() => copyToClipboard(APPLY_GUIDE.outreachMessage, 'Message copied!')}>
            📋 Copy Message
          </button>
        </div>
        <p className="note">Customize [name], [brand], and [link] for each company</p>
      </div>

      {/* Job Boards */}
      <div className="section-card">
        <h3>🔍 Job Boards to Search</h3>
        <div className="job-boards-grid">
          {APPLY_GUIDE.jobBoards.map(board => (
            <div key={board.name} className="job-board-card">
              <a href={board.url} target="_blank" rel="noopener noreferrer">
                <strong>{board.name}</strong>
              </a>
              <span className="regions">{board.regions.join(', ')}</span>
              {board.note && <p className="note">{board.note}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Search Keywords */}
      <div className="section-card">
        <h3>🔑 Search Keywords</h3>
        <div className="keyword-tags">
          {JOB_SEARCH_KEYWORDS.map((kw, i) => (
            <span key={i} className="keyword-tag" onClick={() => copyToClipboard(kw, `Copied: ${kw}`)}>
              {kw}
            </span>
          ))}
        </div>
        <button className="btn secondary" onClick={() => copyToClipboard(JOB_SEARCH_KEYWORDS.join(', '), 'All keywords copied!')}>
          📋 Copy All Keywords
        </button>
      </div>

      {/* K-Beauty Brands */}
      <div className="section-card">
        <h3>🧴 K-Beauty Brands to Target</h3>
        <p>Research these companies — check their Meta Ad Library and TikTok Creative Center first</p>
        <div className="brand-tags">
          {K_BEAUTY_BRANDS.map((brand, i) => (
            <span key={i} className="brand-tag" onClick={() => copyToClipboard(brand, `Copied: ${brand}`)}>
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* India Beauty Brands */}
      <div className="section-card">
        <h3>🇮🇳 Indian Beauty & Wellness Brands</h3>
        <p>D2C brands scaling on Meta/Google — check their ad libraries for creative patterns</p>
        <div className="brand-tags">
          {INDIA_BEAUTY_BRANDS.map((brand, i) => (
            <span key={i} className="brand-tag" onClick={() => copyToClipboard(brand, `Copied: ${brand}`)}>
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* India Sports Brands */}
      <div className="section-card">
        <h3>🏃 Indian Sports & Performance Brands</h3>
        <p>Homegrown + global India teams — look for creative strategist, growth, performance roles</p>
        <div className="brand-tags">
          {INDIA_SPORTS_BRANDS.map((brand, i) => (
            <span key={i} className="brand-tag" onClick={() => copyToClipboard(brand, `Copied: ${brand}`)}>
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Global Motorsports Brands */}
      <div className="section-card">
        <h3>🏎️ Global Motorsports & Performance Brands</h3>
        <p>F1 teams, energy drinks, component brands — engineering-led creative, global remote roles</p>
        <div className="brand-tags">
          {GLOBAL_MOTORSPORTS_BRANDS.map((brand, i) => (
            <span key={i} className="brand-tag" onClick={() => copyToClipboard(brand, `Copied: ${brand}`)}>
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Global SaaS/Creative Tool Brands */}
      <div className="section-card">
        <h3>🚀 Global SaaS & Creative Tool Companies</h3>
        <p>Dev tools, creator economy, productivity — developer/creator-first creative, often remote</p>
        <div className="brand-tags">
          {GLOBAL_SAAS_CREATIVE_BRANDS.map((brand, i) => (
            <span key={i} className="brand-tag" onClick={() => copyToClipboard(brand, `Copied: ${brand}`)}>
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Interview Questions */}
      <div className="section-card">
        <h3>🎤 Interview Practice</h3>
        <p>Prepare answers for these common questions:</p>
        <div className="interview-accordion">
          {APPLY_GUIDE.interviewQuestions.map((iq, i) => (
            <div key={i} className="accordion-item">
              <button className="accordion-header" onClick={() => {}}>
                <span>Q: {iq.question}</span>
                <span className="accordion-icon">▼</span>
              </button>
              <div className="accordion-content" style={{ display: 'block' }}>
                <p><strong>Include in your answer:</strong> {iq.include}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="take-home-tip">
          <strong>💡 Take-home task tip:</strong> State assumptions, give 3 different angles, end with a test plan.
        </div>
      </div>

      {/* Application Tracker Template */}
      <div className="section-card">
        <h3>📊 Application Tracker (Copy to Google Sheets)</h3>
        <div className="template-content code-block">
          Company,Role,Date Sent,Follow-up Date,Reply,Status,Notes
        </div>
        <button className="btn secondary" onClick={() => copyToClipboard('Company,Role,Date Sent,Follow-up Date,Reply,Status,Notes', 'Tracker template copied!')}>
          📋 Copy Template
        </button>
      </div>

      {copiedMessage && (
        <div className="toast">{copiedMessage}</div>
      )}
    </div>
  );
};

export default Apply;