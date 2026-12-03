import React from 'react'; 
import ReactDOM from 'react-dom'; 
 
const Modal = ({ isOpen, onClose, project }) => { 
  if (!isOpen || !project) return null; // Conditional Rendering 
 
  return ReactDOM.createPortal( 
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#111111',
          color: '#e0e0e0',
          border: '2px solid #8b0000',
          boxShadow: '0 0 25px rgba(255, 51, 51, 0.4)',
          padding: '2rem',
          borderRadius: '4px',
          maxWidth: '480px',
          width: '100%'
        }}
      >
        <h2 style={{ color: '#ffffff', borderBottom: '1px solid #8b0000', paddingBottom: '10px', marginBottom: '12px', fontSize: '1.5rem' }}>
          {project.title}
        </h2>
        <p style={{ color: '#ff3333', fontSize: '0.85rem', fontWeight: '600', marginBottom: '12px', letterSpacing: '1px' }}>
          {project.course} • {project.techStack.join(' • ')}
        </p>
        <p style={{ color: '#ccc', lineHeight: '1.7', fontSize: '0.98rem' }}>
          {project.description}
        </p>
        <button onClick={onClose} style={{ marginTop: '1.5rem' }}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};
 
export default Modal; 
 
