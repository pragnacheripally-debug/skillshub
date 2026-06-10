import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">SkillSwap <span>Hub</span></div>
          <p>Learn anything by teaching what you know. The modern hybrid learning platform.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Platform</h4>
            <Link to="/search">Explore</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/profile">Profile</Link>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy document pending.'); }}>Privacy Policy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service document pending.'); }}>Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SkillSwap Hub. All rights reserved.</p>
      </div>
    </footer>
  );
}
