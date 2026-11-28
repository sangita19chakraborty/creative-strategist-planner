import React from 'react';
import { TOOLS } from '../data/plannerData';

const ADDITIONAL_TOOLS = [
  // India-specific research
  { name: "Meta Ad Library (India filter)", use: "Indian brands' live ads + targeting insights", watchout: "Filter by country=India for relevant spend data", url: "https://www.facebook.com/ads/library/?active_status=all&ad_type=all&country=IN" },
  { name: "TikTok Creative Center (India)", use: "Top performing ads in India, trending sounds", watchout: "India trends differ from global — check weekly", url: "https://ads.tiktok.com/creative-center?region=IN" },
  { name: "YouTube Ads Leaderboard India", use: "Most viewed ads in India by quarter", watchout: "Long-form ≠ short-form performance", url: "https://www.thinkwithgoogle.com/intl/en-in/advertising-channels/video/youtube-ads-leaderboard/" },
  { name: "Twitter/X India Trends", use: "Real-time cultural moments for reactive creative", watchout: "Speed matters — 2hr window max", url: "https://twitter.com/explore/tabs/trending" },

  // Influencer & Creator Platforms
  { name: "Qoruz / Influencer.in", use: "Indian influencer discovery + rate cards", watchout: "Verify engagement rates manually", url: "https://qoruz.com" },
  { name: "Wobb / ClanConnect", use: "Creator marketplaces for UGC briefs", watchout: "Quality varies — test with small batch first", url: "https://wobb.in" },
  { name: "AspireIQ / Grin", use: "Global influencer CRM + tracking", watchout: "Expensive — for scaled programs only", url: "https://aspireiq.com" },

  // Creative & Production
  { name: "Canva Pro / Figma", use: "Storyboards, static ads, presentations", watchout: "Keep editable files organized by project", url: "https://canva.com" },
  { name: "CapCut / InShot / VN", use: "Mobile-first video editing for Reels/TikTok", watchout: "Check music licensing for commercial use", url: "https://capcut.com" },
  { name: "Runway / Pika / Luma", use: "AI video generation for concept visualization", watchout: "Not production-ready — use for storyboards only", url: "https://runwayml.com" },
  { name: "Midjourney / DALL-E 3", use: "Concept art, hook visualizations, moodboards", watchout: "Copyright unclear — don't use in final ads", url: "https://midjourney.com" },

  // Analytics & Testing
  { name: "Google Analytics 4", use: "Funnel analysis, attribution, audience insights", watchout: "Set up events before launching tests", url: "https://analytics.google.com" },
  { name: "Meta Ads Manager", use: "Paid test launches, audience testing, breakdowns", watchout: "Learning phase = 50 conversions/ad set", url: "https://business.facebook.com/adsmanager" },
  { name: "Google Ads / YouTube Ads", use: "Search + video testing, keyword research", watchout: "Creative fatigue hits faster on YouTube", url: "https://ads.google.com" },
  { name: "Mixpanel / Amplitude", use: "Product analytics, cohort retention", watchout: "Overkill for pure ad testing", url: "https://mixpanel.com" },

  // Competitive Intelligence
  { name: "Sensor Tower / data.ai", use: "App install creative + spend estimates", watchout: "Expensive — use free tier strategically", url: "https://sensortower.com" },
  { name: "SimilarWeb", use: "Traffic sources, referral channels, audience overlap", watchout: "Estimates only — directional, not absolute", url: "https://similarweb.com" },
  { name: "BuiltWith / Wappalyzer", use: "Tech stack detection for landing pages", watchout: "Surface-level only", url: "https://builtwith.com" },
];

const Tools = () => {
  const copyUrl = (url, name) => {
    navigator.clipboard.writeText(url);
    alert(`${name} URL copied!`);
  };

  const allTools = [...TOOLS, ...ADDITIONAL_TOOLS];

  return (
    <div className="tab-content tools">
      <header className="content-header">
        <h2>🔧 Tools & Platforms</h2>
        <p className="tagline">Essential tools for research, creation, and tracking — core + India/Global additions</p>
      </header>

      <div className="tools-grid">
        {allTools.map((tool, i) => (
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

      <div className="section-card">
        <h3>🎯 Quick-Start Tool Stack by Focus</h3>
        <div className="tool-stacks">
          <div className="tool-stack">
            <h4>🇮🇳 India Market Entry (K-Beauty/Sports)</h4>
            <p><strong>Research:</strong> Meta Ad Library (India), TikTok Creative Center (India), YouTube Ads Leaderboard India</p>
            <p><strong>Creative:</strong> Canva/Figma (storyboards), CapCut (Reels), Midjourney (concepts)</p>
            <p><strong>Creators:</strong> Qoruz, Wobb, Instagram Collab Manager</p>
            <p><strong>Testing:</strong> Meta Ads Manager (₹500/day tests), GA4 (funnel)</p>
          </div>
          <div className="tool-stack">
            <h4>🏎️ Motorsports/Global Performance</h4>
            <p><strong>Research:</strong> Meta Ad Library (Global), F1/team official channels, Red Bull Media House</p>
            <p><strong>Creative:</strong> Figma (technical specs), CapCut/After Effects (high-production)</p>
            <p><strong>Creators:</strong> Sim racing creators, F1 content creators, engineering YouTubers</p>
            <p><strong>Testing:</strong> Meta/Google Ads (global targeting), Mixpanel (product)</p>
          </div>
          <div className="tool-stack">
            <h4>🚀 SaaS/Creator Tools (Remote/Global)</h4>
            <p><strong>Research:</strong> Competitor blogs, Product Hunt, G2 reviews, Twitter dev community</p>
            <p><strong>Creative:</strong> Figma (product screens), Loom (demos), Midjourney (illustrations)</p>
            <p><strong>Creators:</strong> Dev advocates, technical YouTubers, newsletter sponsors</p>
            <p><strong>Testing:</strong> Google Ads (search intent), Meta (retargeting), PostHog (product)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;