import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import './OnboardingPage.css';

export function OnboardingPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [skillsToTeach, setSkillsToTeach] = useState('');
  const [skillsToLearn, setSkillsToLearn] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically save this information to the backend or global state
    console.log('Onboarding complete:', { name, skillsToTeach, skillsToLearn });
    navigate('/dashboard');
  };

  return (
    <div className="onboarding-page animate-fade-in">
      <Card className="onboarding-card">
        <h2 className="onboarding-title">Complete Your Profile</h2>
        <p className="onboarding-subtitle">
          Tell us about yourself and what skills you want to exchange.
        </p>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <Input 
            label="Your Name" 
            type="text" 
            placeholder="John Doe" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
          />
          <Input 
            label="Skills You Can Teach" 
            type="text" 
            placeholder="e.g. React, JavaScript, Design (comma separated)" 
            value={skillsToTeach}
            onChange={(e) => setSkillsToTeach(e.target.value)}
            required 
          />
          <Input 
            label="Skills You Want To Learn" 
            type="text" 
            placeholder="e.g. Python, Marketing, Guitar (comma separated)" 
            value={skillsToLearn}
            onChange={(e) => setSkillsToLearn(e.target.value)}
            required 
          />

          <Button type="submit" variant="primary" className="onboarding-submit-btn">
            Go to Dashboard
          </Button>
        </form>
      </Card>
    </div>
  );
}
