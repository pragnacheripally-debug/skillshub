import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Shield, Edit3, Award } from 'lucide-react';
import './ProfilePage.css';

export function ProfilePage() {
  const [isPaidEnabled, setIsPaidEnabled] = useState(false);

  return (
    <div className="profile-page animate-fade-in">
      <div className="profile-layout">
        
        {/* Sidebar */}
        <div className="profile-sidebar">
          <Card className="user-profile-card">
            <div className="profile-avatar-lg">JD</div>
            <h2>John Doe</h2>
            <p className="profile-role">Web Developer & Student</p>
            <Button variant="outline" className="w-100 mt-4" onClick={() => alert('Edit profile functionality will be available in next update!')}><Edit3 size={16} /> Edit Profile</Button>
            
            <div className="profile-badges mt-4 pt-4 border-top">
              <div className="badge-item">
                <Award size={18} className="text-secondary" />
                <span>Top Teacher</span>
              </div>
              <div className="badge-item">
                <Shield size={18} className="text-success" />
                <span>Verified College</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="profile-content">
          <h2>Skills Settings</h2>
          <Card className="settings-card">
            <div className="settings-group">
              <label className="settings-label">Skills I can Teach</label>
              <Input type="text" placeholder="e.g. React, UI Design, Guitar" defaultValue="React, UI Design" />
            </div>
            <div className="settings-group">
              <label className="settings-label">Skills I want to Learn</label>
              <Input type="text" placeholder="e.g. Python, Piano" defaultValue="Python" />
            </div>
            <Button variant="primary" onClick={() => alert('Your skill preferences have been saved securely!')}>Save Skills</Button>
          </Card>

          <h2 className="mt-4">Teaching Preferences</h2>
          <Card className="settings-card">
            <div className="toggle-row">
              <div className="toggle-info">
                <h4>Available for Skill Exchange (Free)</h4>
                <p>Allow users to match and swap skills with you for free.</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
              </label>
            </div>

            <div className="toggle-row mt-4 pt-4 border-top">
              <div className="toggle-info">
                <h4>Available for Paid Teaching</h4>
                <p>Allow users without skills to learn from you by paying a small fee.</p>
              </div>
              <label className="switch">
                <input type="checkbox" checked={isPaidEnabled} onChange={(e) => setIsPaidEnabled(e.target.checked)} />
                <span className="slider round"></span>
              </label>
            </div>

            {isPaidEnabled && (
              <div className="upi-settings animate-fade-in mt-4">
                <Input label="Your Hourly Rate (₹)" type="number" placeholder="e.g. 200" />
                <Input label="UPI ID (for receiving payments)" type="text" placeholder="e.g. johndoe@upi" />
                <p className="upi-note text-muted">Payments will be sent directly to this UPI ID via GPay, PhonePe, or Paytm.</p>
              </div>
            )}
            <Button variant="primary" className="mt-4" onClick={() => alert('Your teaching preferences and UPI settings have been updated!')}>Update Preferences</Button>
          </Card>
        </div>

      </div>
    </div>
  );
}
