import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Role from './components/Role';
import SkillsMap from './components/SkillsMap';
import Learn from './components/Learn';
import Courses from './components/Courses';
import Projects from './components/Projects';
import Planner from './components/Planner';
import Apply from './components/Apply';
import Tools from './components/Tools';
import Resources from './components/Resources';
import './App.css';

const tabComponents = {
  overview: Overview,
  role: Role,
  skills: SkillsMap,
  learn: Learn,
  courses: Courses,
  projects: Projects,
  planner: Planner,
  apply: Apply,
  tools: Tools,
  resources: Resources,
};

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const ActiveComponent = tabComponents[activeTab];

  return (
    <div className="app">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        <ActiveComponent />
      </main>
    </div>
  );
}

export default App;