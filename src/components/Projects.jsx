import React from 'react';

const Projects = () => {
  return (
    <div id="projects" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
      <div className="term-panel" style={{ margin: 0 }}>
        <h2 className="term-header">RECENT_DEPLOYMENTS</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3 style={{ color: 'var(--term-green)', fontFamily: 'var(--term-font)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Social Media Platform</h3>
            <p className="term-text" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>Full-stack social network built with NestJS, React, MongoDB, WebSockets, Cloudinary, and JWT authentication. Includes real-time messaging and media uploads.</p>
          </div>

          <div>
            <h3 style={{ color: 'var(--term-green)', fontFamily: 'var(--term-font)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Hexa AI</h3>
            <p className="term-text" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>Contributed production-ready Next.js and TypeScript frontend pages for an AI-powered application, including product, careers, privacy, and contact experiences.</p>
          </div>
        </div>
      </div>

      <div className="term-panel term-panel-blue" style={{ margin: 0 }}>
        <h2 className="term-header">EXPERIENCE_LOG</h2>
        <div style={{ background: '#000', padding: '1rem', borderRadius: '4px', border: '1px solid #1e293b', flex: 1 }}>
          <pre style={{ color: 'var(--term-text)', fontSize: '0.85rem', overflowX: 'auto' }}>
            <code style={{ color: '#98c379' }}>REDFOX DISPATCH LLC · Sep 2026 – Present</code>{'\n\n'}
            Continue building an internal GPS tracking and dispatch platform with NestJS, Flutter, and WebSockets. Added Cloudinary-powered image and video sharing for dispatchers and drivers.{'\n\n'}
            <code style={{ color: '#98c379' }}>VERDANT SOFT · Aug 2025 – Aug 2026</code>{'\n\n'}
            Shipped Mayford Engineering Consulting production pages, built Hexa AI frontend pages, stabilized a QR tool, and delivered customization, export, and Stripe features.{'\n\n'}
            <a href="https://www.mayfordeng.com/about" target="_blank" rel="noreferrer" style={{ color: '#56b6c2' }}>mayfordeng.com/about</a>
          </pre>
        </div>
      </div>
    </div>
  );
};
export default Projects;
