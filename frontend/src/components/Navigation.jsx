// Navigation Component - links to different pages
import React from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav className="nav container">
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none' }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '800',
          color: 'white',
          fontSize: '1.3rem',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          F
        </div>
        <span style={{ 
          fontSize: '1.1rem', 
          fontWeight: '700', 
          color: '#e2e8f0',
          letterSpacing: '0.5px',
          textTransform: 'uppercase'
        }}>
          Faculty System
        </span>
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Link to="/">Home</Link>
        <Link to="/faculty">Faculty</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/timetable">Timetable</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
