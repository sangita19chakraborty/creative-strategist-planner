import React from 'react';
import { TOOLS } from '../data/plannerData';

const Tools = () => {
  const copyUrl = (url, name) => {
    navigator.clipboard.writeText(url);
    alert(`${name} URL copied!`);
  };

  return (
    <div className="tab-content tools">
      <header className="content-header">
        <h2>🔧 Tools & Platforms</h2>
        <p className="tagline">Essential tools for research, creation, and tracking</p>
      </header>

      <div className="tools-grid">
        {TOOLS.map((tool, i) => (
          <article key={i} className="tool-card">
            <div className="tool-header">
              <h3>{tool.name}</h3>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tool-link"
                onClick={(e) => {
                  e.stopPropagation();
                  copyUrl(tool.url, tool.name);
                }}
              >
                🔗 Open
              </a>
            </div>
            <div className="tool-use">
              <strong>Use for:</strong> {tool.use}
            </div>
            <div className="tool-watchout">
              <strong>⚠️ Watch out:</strong> {tool.watchout}
            </div>
          </article>
        ))}
      </div>

      <div className="section-card">
        <h3>📋 Swipe File Setup (Google Sheets)</h3>
        <p>Create a sheet with these columns:</p>
        <div className="template-content code-block">
          Date Saved,Platform,Brand,Product,Format,Hook,Angle,Awareness Stage,CTA,Link,Notes,Tags
        </div>
        <p>Tag each ad with: awareness stage, framework used (PAS/AIDA), persuasion principles, biases spotted</p>
      </div>

      <div className="section-card">
        <h3>🧪 Test Log Setup (Google Sheets)</h3>
        <p>Paste this header row:</p>
        <div className="template-content code-block">
          test_id,date,platform,angle,hook,variable_changed,views,hook_rate,hold_rate,saves,shares,clicks,learning,next_action
        </div>
      </div>
    </div>
  );
};

export default Tools;