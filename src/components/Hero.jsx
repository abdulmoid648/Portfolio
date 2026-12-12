import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="hero-section" style={{ minHeight: '60vh', paddingTop: 0 }}>
      <div className="hero-container" style={{ alignItems: 'flex-start' }}>
        {/* Left Side */}
        <motion.div
          className="hero-left term-panel"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1, marginTop: '2rem' }}
        >
          <div className="term-header">SYS_INFO</div>
          <div className="term-text" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>

            <span>[IDENTITY]: <span style={{ color: 'white' }}>Abdul Moied</span></span>
            <span>[ROLE]: <span style={{ color: 'white' }}>Fullstack Developer // Remote</span></span>
            <span>[FOCUS]: <span style={{ color: 'white' }}>Real-Time Systems · React · Next.js · NestJS · Flutter</span></span>
            <span>[LOCATION]: <span style={{ color: 'white' }}>Lahore_PK // Global_Remote</span></span>
            <br />
            <span style={{ color: 'var(--term-dim)', lineHeight: '1.6' }}>
              {"I build production web and mobile apps with live location tracking, instant messaging, and data that updates the moment something changes. I own features end to end—from backend and real-time layers to the driver-facing mobile app."}
            </span>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <button className="term-btn">{'> AVAILABLE_FOR_REMOTE_WORK'}</button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
