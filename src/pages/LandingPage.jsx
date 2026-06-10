import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import './LandingPage.css';
import { Zap, Users, GraduationCap, ShieldCheck } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="landing-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Learn Anything by <span className="highlight">Teaching What You Know</span></h1>
          <p className="hero-subtitle">
            Exchange skills, connect with top students, and grow together. Or learn from experts without a skill to swap by paying a small fee via UPI.
          </p>
          <div className="hero-actions">
            <Link to="/search">
              <Button variant="primary" className="hero-btn">Find Skill Partners</Button>
            </Link>
            <Link to="/upi-pay">
              <Button variant="outline" className="hero-btn">Learn by Paying (UPI)</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Badge Section */}
      <section className="stats-banner">
        <div className="stat-item"><Users size={24} /> <span>10,000+ Students</span></div>
        <div className="stat-item"><GraduationCap size={24} /> <span>500+ Skills</span></div>
        <div className="stat-item"><Zap size={24} /> <span>Live Matching</span></div>
        <div className="stat-item"><ShieldCheck size={24} /> <span>Verified Profiles</span></div>
      </section>

      {/* Features Outline */}
      <section className="features-section">
        <h2 className="section-title">How SkillSwap Hub Works</h2>
        <div className="features-grid">
          <Card hoverable className="feature-card">
            <div className="feature-icon bg-primary-soft">1</div>
            <h3>Create Profile</h3>
            <p>List the skills you can teach and the skills you want to learn. Set your availability.</p>
          </Card>
          <Card hoverable className="feature-card">
            <div className="feature-icon bg-secondary-soft">2</div>
            <h3>Smart AI Matching</h3>
            <p>Our algorithm finds the perfect partner based on complementary skills and match score.</p>
          </Card>
          <Card hoverable className="feature-card">
            <div className="feature-icon bg-success-soft">3</div>
            <h3>Learn or Earn</h3>
            <p>Swap skills for free, or charge a small fee easily paid via UPI (GPay, PhonePe, Paytm).</p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to accelerate your learning?</h2>
          <p>Join the community today and start exchanging knowledge.</p>
          <Link to="/auth">
            <Button variant="primary">Get Started for Free</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
