import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPage.css';

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    // mock auth flow
    setTimeout(() => {
      navigate('/onboarding');
    }, 500);
  };

  return (
    <div className="auth-page animate-fade-in">
      <Card className="auth-card">
        <h2 className="auth-title">{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
        <p className="auth-subtitle">
          {isLogin ? 'Sign in to connect with skill partners.' : 'Join SkillSwap Hub to start learning and teaching.'}
        </p>

        <form onSubmit={handleAuth} className="auth-form">
          {!isLogin && (
            <Input label="Full Name" type="text" placeholder="John Doe" required />
          )}
          <Input label="Email Address" type="email" placeholder="you@university.edu" required />
          <Input label="Password" type="password" placeholder="••••••••" required />

          <Button type="submit" variant="primary" className="auth-submit-btn">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <div className="auth-toggle">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button className="text-secondary btn-link" type="button" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}
