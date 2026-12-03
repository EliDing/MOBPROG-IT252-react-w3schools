import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import Modal from './components/Modal';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  const projects = [
    {
      id: 1,
      title: "Black Clover Digital Archive",
      course: "WEBPROG",
      techStack: ["HTML", "CSS", "JavaScript"],
      isCompleted: true,
      description: "An interactive fan archive featuring Magic Knight squad rosters, character stat modals, story arc timelines, and a live keyword search engine."
    },
    {
      id: 2,
      title: "USERDES Prototype Rebuild in ReactJS",
      course: "WEBPROG",
      techStack: ["React", "Vite", "Tailwind CSS"],
      isCompleted: false,
      description: "Transformed a static USERDES UI prototype into a modular, interactive React web application using Tailwind CSS, reusable props, dynamic lists, and state hooks."
    },
    {
      id: 3,
      title: "Personal Developer Portfolio",
      course: "MOBPROG",
      techStack: ["React", "React Router", "Sass", "CSS Modules"],
      isCompleted: true,
      description: "A multi-page responsive portfolio featuring React Router navigation, Context API theme switching, React Portals, Higher-Order Components, and a custom Black Clover theme."
    }
  ];

  useEffect(() => {
    document.title = state.darkMode
      ? "Elijah Dinglasan | Grimoire (Obsidian)"
      : "Elijah Dinglasan | Grimoire (Crimson)";
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => filter === 'ALL' ? true : p.isCompleted);
  }, [filter]);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div style={{
      backgroundColor: state.darkMode ? '#140c0c' : '#0a0a0a',
      color: '#e0e0e0',
      minHeight: '100vh',
      transition: 'background-color 0.3s ease'
    }}>
      <LegacyBadge />
      <Header />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/projects"
            element={
              <Projects
                filteredProjects={filteredProjects}
                handleFilterChange={handleFilterChange}
                isPending={isPending}
                handleSelectProject={handleSelectProject}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
