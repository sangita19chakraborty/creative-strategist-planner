import React from 'react';
import { BOOKS, ARTICLES, COURSES, LEARNING_THEORIES, K_BEAUTY_BRANDS, JOB_SEARCH_KEYWORDS, INDIA_BEAUTY_BRANDS, INDIA_SPORTS_BRANDS, GLOBAL_MOTORSPORTS_BRANDS, GLOBAL_SAAS_CREATIVE_BRANDS } from '../data/plannerData';

const Resources = () => {
  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied!`);
  };

  const allLinks = [
    ...COURSES.map(c => ({ title: c.name, url: c.url, category: 'Course' })),
    ...ARTICLES.filter(a => a.url && a.url !== '#').map(a => ({ title: a.title, url: a.url, category: 'Article' })),
    { title: 'Meta Ad Library', url: 'https://www.facebook.com/ads/library/', category: 'Tool' },
    { title: 'TikTok Creative Center', url: 'https://ads.tiktok.com/creative-center', category: 'Tool' },
    { title: 'Google Sheets', url: 'https://sheets.google.com', category: 'Tool' },
    { title: 'Figma', url: 'https://www.figma.com', category: 'Tool' },
    { title: 'CapCut', url: 'https://www.capcut.com', category: 'Tool' },
    { title: 'LinkedIn Jobs', url: 'https://linkedin.com/jobs', category: 'Job Board' },
    { title: 'Wanted (Korea)', url: 'https://www.wanted.co.kr', category: 'Job Board' },
    { title: 'KOWORK', url: 'https://kowork.ai', category: 'Job Board' },
    { title: 'Wellfound', url: 'https://wellfound.com', category: 'Job Board' },
  ];

  return (
    <div className="tab-content resources">
      <header className="content-header">
        <h2>📖 Resources & Links</h2>
        <p className="tagline">All links in one place — courses, articles, tools, job boards</p>
      </header>

      <div className="section-card">
        <h3>📚 Books Reading Schedule</h3>
        <ul className="resource-list">
          {BOOKS.map((book, i) => (
            <li key={i}>
              <strong>Weeks {book.weeks}:</strong> <em>{book.title}</em> by {book.author}
              <br />
              <small>Focus: {book.focus} • Priority: {book.priority}</small>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-card">
        <h3>📰 Articles by Week</h3>
        <ul className="resource-list">
          {ARTICLES.map((article, i) => (
            <li key={i}>
              <strong>Week {article.week}:</strong> {article.title}
              <br />
              <small>Source: {article.source}</small>
              {article.url && article.url !== '#' && (
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                  🔗 Open
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="section-card">
        <h3>🎓 Course Links</h3>
        <ul className="resource-list">
          {COURSES.map(course => (
            <li key={course.id}>
              <strong>{course.name}</strong> ({course.platform})
              <br />
              <small>Week {course.week} • {course.time} • {course.cost}</small>
              <a href={course.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                🔗 Open Course
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-card">
        <h3>🔧 Tool Links</h3>
        <div className="link-grid">
          {[
            { name: 'Meta Ad Library', url: 'https://www.facebook.com/ads/library/', desc: 'Competitors\' live ads' },
            { name: 'TikTok Creative Center', url: 'https://ads.tiktok.com/creative-center', desc: 'Top ads and trends' },
            { name: 'Google Sheets', url: 'https://sheets.google.com', desc: 'Swipe file & test log' },
            { name: 'Figma', url: 'https://www.figma.com', desc: 'Storyboards & static ads' },
            { name: 'CapCut', url: 'https://www.capcut.com', desc: 'Hook variations' },
          ].map((tool, i) => (
            <a key={i} href={tool.url} target="_blank" rel="noopener noreferrer" className="link-card">
              <strong>{tool.name}</strong>
              <span>{tool.desc}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="section-card">
        <h3>💼 Job Board Links</h3>
        <div className="link-grid">
          {[
            { name: 'LinkedIn Jobs', url: 'https://linkedin.com/jobs', desc: 'Global + India + Korea + SE Asia' },
            { name: 'Wellfound (AngelList)', url: 'https://wellfound.com', desc: 'Global startups, early-stage creative roles' },
            { name: 'Naukri.com', url: 'https://www.naukri.com', desc: 'India\'s largest job board' },
            { name: 'Cutshort', url: 'https://cutshort.io', desc: 'India tech/startup, referral-based' },
            { name: 'Instahyre', url: 'https://instahyre.com', desc: 'India curated startup roles' },
            { name: 'Wanted', url: 'https://www.wanted.co.kr', desc: 'Korea tech/creative roles' },
            { name: 'KOWORK', url: 'https://kowork.ai', desc: 'K-beauty/fashion listings' },
            { name: 'Glassdoor', url: 'https://glassdoor.com', desc: 'Company reviews + salary data' },
            { name: 'Creativepool', url: 'https://creativepool.com', desc: 'UK/Europe/Global creative industry' },
            { name: 'The Dots', url: 'https://the-dots.com', desc: 'UK/Europe/Global creative network' },
            { name: 'Behance Jobs', url: 'https://behance.net/jobs', desc: 'Global portfolio-first creative roles' },
          ].map((board, i) => (
            <a key={i} href={board.url} target="_blank" rel="noopener noreferrer" className="link-card">
              <strong>{board.name}</strong>
              <span>{board.desc}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="section-card">
        <h3>🔑 Copy-Paste References</h3>
        <div className="copy-buttons">
          <button className="btn secondary" onClick={() => copyText(JOB_SEARCH_KEYWORDS.join(', '), 'Job keywords')}>
            📋 All Job Search Keywords
          </button>
          <button className="btn secondary" onClick={() => copyText(K_BEAUTY_BRANDS.join(', '), 'K-beauty brands')}>
            📋 All K-Beauty Brands
          </button>
          <button className="btn secondary" onClick={() => copyText(INDIA_BEAUTY_BRANDS.join(', '), 'India beauty brands')}>
            📋 All India Beauty Brands
          </button>
          <button className="btn secondary" onClick={() => copyText(INDIA_SPORTS_BRANDS.join(', '), 'India sports brands')}>
            📋 All India Sports Brands
          </button>
          <button className="btn secondary" onClick={() => copyText(GLOBAL_MOTORSPORTS_BRANDS.join(', '), 'Global motorsports brands')}>
            📋 All Motorsports Brands
          </button>
          <button className="btn secondary" onClick={() => copyText(GLOBAL_SAAS_CREATIVE_BRANDS.join(', '), 'SaaS creative brands')}>
            📋 All SaaS/Creative Brands
          </button>
          <button className="btn secondary" onClick={() => copyText(
            LEARNING_THEORIES.map(t => t.title).join('\n'), 'Theories'
          )}>
            📋 All Theory Names
          </button>
        </div>
      </div>

      <div className="section-card">
        <h3>📋 All Links (Export)</h3>
        <button className="btn primary" onClick={() => {
          const csv = ['Title,URL,Category', ...allLinks.map(l => `"${l.title}","${l.url}","${l.category}"`)].join('\n');
          copyText(csv, 'Links CSV');
        }}>
          📥 Download All Links as CSV
        </button>
        <table className="links-table">
          <thead>
            <tr><th>Title</th><th>Category</th><th>Action</th></tr>
          </thead>
          <tbody>
            {allLinks.map((link, i) => (
              <tr key={i}>
                <td>{link.title}</td>
                <td><span className="category-badge">{link.category}</span></td>
                <td>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn secondary small">
                    Open
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Resources;