import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import './Navbar.css';

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          SkillSwap <span>Hub</span>
        </Link>
        <div className="navbar-links">
          <Link to="/search">Explore</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
        </div>
        <div className="navbar-actions">
          <Link to="/auth">
            <Button variant="primary">Sign In</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
