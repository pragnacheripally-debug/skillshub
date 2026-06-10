import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Calendar, Award, Clock } from 'lucide-react';
import './DashboardPage.css';

export function DashboardPage() {
  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header">
        <h1>Welcome back, <span className="text-primary">John</span></h1>
        <p>You have 2 new session requests today.</p>
      </div>

      <div className="dashboard-stats">
        <Card className="stat-card">
          <Award className="stat-icon" size={24} />
          <div>
            <h3>350</h3>
            <p>Points Earned</p>
          </div>
        </Card>
        <Card className="stat-card">
          <Clock className="stat-icon" size={24} />
          <div>
            <h3>12 hrs</h3>
            <p>Learning Time</p>
          </div>
        </Card>
        <Card className="stat-card">
          <Calendar className="stat-icon" size={24} />
          <div>
            <h3>4</h3>
            <p>Upcoming Sessions</p>
          </div>
        </Card>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-column">
          <h2>Your Learning Progress</h2>
          <Card className="progress-card mb-4">
            <div className="progress-item">
              <div className="progress-header">
                <span className="skill-name">Java Basics</span>
                <span className="skill-pct">70%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '70%', background: 'var(--primary)' }}></div>
              </div>
              <p className="progress-meta">Next session: Tomorrow, 10:00 AM</p>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span className="skill-name">UI Design</span>
                <span className="skill-pct">45%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '45%', background: 'var(--secondary)' }}></div>
              </div>
              <p className="progress-meta">Next session: Friday, 6:00 PM</p>
            </div>
          </Card>

          <h2 className="mt-4">Upcoming Schedule</h2>
          <Card className="schedule-card">
            <div className="schedule-item">
              <div className="date-box">
                <span className="month">MAR</span>
                <span className="day">26</span>
              </div>
              <div className="schedule-info">
                <h4>Teaching React Routing</h4>
                <p>with Alice J.</p>
              </div>
              <Button variant="outline" className="sm-btn" onClick={() => alert('Connecting to Google Meet session...')}>Join Meet</Button>
            </div>
          </Card>
        </div>

        <div className="dashboard-column">
          <h2>Transaction History (UPI)</h2>
          <Card className="tx-card mb-4">
            <div className="tx-list">
              <div className="tx-item">
                <div className="tx-info">
                  <h4>Paid for Advanced Figma</h4>
                  <p>Sarah K. &bull; Mar 20, 2026</p>
                </div>
                <div className="tx-amount tx-minus">- ₹400</div>
              </div>
              <div className="tx-item">
                <div className="tx-info">
                  <h4>Received for Java Tutoring</h4>
                  <p>Vikram S. &bull; Mar 18, 2026</p>
                </div>
                <div className="tx-amount tx-plus">+ ₹250</div>
              </div>
            </div>
          </Card>
          
          <h2 className="mt-4">Recent Messages</h2>
          <Card className="messages-card">
            <div className="msg-item">
              <div className="msg-avatar">A</div>
              <div className="msg-content">
                <h4>Alice J.</h4>
                <p>Hey, are we still on for tomorrow's React session?</p>
              </div>
              <span className="msg-time">2h ago</span>
            </div>
            <div className="msg-item">
              <div className="msg-avatar">S</div>
              <div className="msg-content">
                <h4>Sarah K.</h4>
                <p>I shared the Figma file link above.</p>
              </div>
              <span className="msg-time">Yesterday</span>
            </div>
            <Button variant="ghost" className="view-all-btn mt-4" onClick={() => alert('Loading complete message inbox...')}>View All Messages</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
