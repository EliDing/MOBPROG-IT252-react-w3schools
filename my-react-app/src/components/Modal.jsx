import React from 'react'; 
import ReactDOM from 'react-dom'; 
 
const Modal = ({ isOpen, onClose, projectTitle }) => { 
  if (!isOpen) return null; // Conditional Rendering 
 
  return ReactDOM.createPortal( 
    <div style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(5px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
    }}>
      <div style={{
        background: '#111111',
        color: '#e0e0e0',
        border: '2px solid #8b0000',
        boxShadow: '0 0 25px rgba(255, 51, 51, 0.4)',
        padding: '2.5rem',
        borderRadius: '4px',
        maxWidth: '450px',
        width: '90%'
      }}>
        <h2 style={{ color: '#ffffff', borderBottom: '1px solid #8b0000', paddingBottom: '10px', marginBottom: '15px' }}>
          {projectTitle}
        </h2>
        <p style={{ color: '#ccc', lineHeight: '1.8' }}>Built during my 2nd Year at Asia Pacific College. Ready for live demo!</p>
        <button onClick={onClose} style={{ marginTop: '1.5rem' }}>Close</button>
      </div> 
    </div>, 
    document.getElementById('modal-root') 
  ); 
}; 
 
export default Modal; 
 
