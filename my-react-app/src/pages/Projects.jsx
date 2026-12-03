import React from 'react';
import ProjectCard from '../components/ProjectCard';
import withLogger from '../hoc/withLogger';

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const Projects = ({ filteredProjects, handleFilterChange, isPending, handleSelectProject }) => {
  return (
    <section>
      <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '1px solid #2a2a2a', paddingBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '2rem', color: '#ffffff', marginBottom: '0.5rem' }}>My Projects</h2>
        <p style={{ color: '#999', fontSize: '0.95rem' }}>
          Select a project card below to inspect its details and tech stack.
        </p>
      </div>

      <div style={{ marginBottom: '1.75rem', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button onClick={() => handleFilterChange('ALL')}>All Projects</button>
        <button onClick={() => handleFilterChange('COMPLETED')}>Completed Only</button>
        {isPending && <span style={{ color: '#ff3333', fontSize: '0.9rem' }}>Filtering...</span>}
      </div>

      <div className="project-grid">
        {filteredProjects.map((proj) => (
          <LoggedProjectCard
            key={proj.id}
            {...proj}
            onSelect={handleSelectProject}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
