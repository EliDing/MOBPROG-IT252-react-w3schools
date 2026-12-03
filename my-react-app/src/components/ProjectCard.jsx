import React from 'react'; 
 
const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => { 
  // CSS-in-JS Object 
const cardStyle = {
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
    statusBadge = <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>; 
  } else { 
    statusBadge = <span style={{ color: 'orange', fontWeight: 'bold' }}>⏳ Ongoing APC Project</span>; 
  } 
 
  return ( 
    <div style={cardStyle}> 
      <h3>{title}</h3> {/* JSX Expression */} 
      <p><small>Subject: {course}</small></p> 
      <p>Tech: {techStack.join(', ')}</p> 
      <div style={{ margin: '10px 0' }}>{statusBadge}</div> 
       
      {/* React Events */} 
      <button onClick={() => onSelect(title)}>View Details</button> 
    </div> 
  ); 
}; 
 
export default ProjectCard; 
 
