import React from 'react'; 
 
const ProjectCard = ({ title, course, techStack, isCompleted, description, onSelect }) => { 
  // CSS-in-JS Object 
const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid #333',
    borderLeft: isCompleted ? '3px solid #8b0000' : '3px dashed #ff3333',
    borderRadius: '4px',
    padding: '1.5rem',
    backgroundColor: '#111111',
    color: '#e0e0e0',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.6)',
    transition: 'all 0.3s ease'
  };
 
  // JSX If Statement (handled via variable before return) 
  let statusBadge; 
  if (isCompleted) { 
    statusBadge = <span style={{ color: '#4ade80', fontWeight: '600', fontSize: '0.9rem' }}>✓ Completed</span>; 
  } else { 
    statusBadge = <span style={{ color: '#ff3333', fontWeight: '600', fontSize: '0.9rem'  }}>⏳ Ongoing APC Project</span>; 
  } 
 
  return (
   <div style={cardStyle}>
      <div>
        <h3 style={{ color: '#ffffff', marginBottom: '0.4rem', fontSize: '1.25rem' }}>{title}</h3>
        <p style={{ color: '#999', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Subject: <strong style={{ color: '#e0e0e0' }}>{course}</strong>
        </p>
        <p style={{ color: '#ccc', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
          Tech: {techStack.join(', ')}
        </p>
      </div>

      <div>
        <div style={{ margin: '0.75rem 0 1rem 0' }}>{statusBadge}</div>
        <button onClick={() => onSelect({ title, course, techStack, description, isCompleted })}>
          View Details
        </button>
      </div>
    </div>
  );
};
 
export default ProjectCard; 
 
