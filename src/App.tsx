import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutResearch from './components/AboutResearch';
import LarShowcase from './components/LarShowcase';
import ProjectsSection from './components/ProjectsSection';
import PublicationsSection from './components/PublicationsSection';
import AcademicTimeline from './components/AcademicTimeline';
import ContactFooter from './components/ContactFooter';
import './App.css';

const App: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`portfolio-app theme-${theme}`}>
      <Navbar />
      <main>
        <Hero />
        <AboutResearch />
        <LarShowcase />
        <ProjectsSection />
        <PublicationsSection />
        <AcademicTimeline />
      </main>
      <ContactFooter />
    </div>
  );
};

export default App;
