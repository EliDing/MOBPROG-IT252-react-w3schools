import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section
      style={{
        textAlign: 'center',
        padding: '4rem 1.5rem',
        background: 'linear-gradient(rgba(10, 10, 10, 0.88), rgba(10, 10, 10, 0.92)), #151515',
        border: '1px solid #2a2a2a',
        borderTop: '3px solid #8b0000',
        borderRadius: '4px',
        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.7)'
      }}
    >
      <p style={{ color: '#ff3333', letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '0.75rem', fontWeight: '600' }}>
        Developer Grimoire
      </p>
      <h1 style={{ fontSize: '2.5rem', color: '#ffffff', marginBottom: '1.25rem' }}>
        Surpass Your Limits
      </h1>
      <p style={{ maxWidth: '660px', margin: '0 auto 2rem auto', color: '#ccc', fontSize: '1.05rem', lineHeight: '1.8' }}>
        Hi, I’m <strong style={{ color: '#ffffff' }}>Elijah Adrian Dinglasan</strong>—a 2nd Year BSIT student at Asia Pacific College driven by video games, music, and building clean, interactive web experiences. From crafting anime-inspired digital archives to engineering component-based React apps, I bring the same focus and rhythm from gaming and music into every line of code.
      </p>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/projects">
          <button>Explore Projects</button>
        </Link>
        <Link to="/contact">
          <button>Send a Message</button>
        </Link>
      </div>
    </section>
  );
};

export default Home;
