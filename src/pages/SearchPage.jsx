import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Search, Filter, Star } from 'lucide-react';
import './SearchPage.css';

const MOCK_USERS = [
  { id: 1,  name: "Alice J.",    role: "Web Dev Expert",       teaching: "React, CSS",            learning: "UI Design",          match: 95, type: 'swap', rating: 4.8 },
  { id: 2,  name: "Rahul M.",    role: "Data Scientist",        teaching: "Python, ML",            learning: "Public Speaking",    match: 88, type: 'swap', rating: 4.5 },
  { id: 3,  name: "Sarah K.",    role: "Pro Designer",          teaching: "Figma, Adobe XD",       learning: "None",               match: null, type: 'paid', price: "₹200/hr", rating: 4.9 },
  { id: 4,  name: "Vikram S.",   role: "CS Student",            teaching: "Java Basics",           learning: "React",              match: 70, type: 'swap', rating: 4.1 },
  { id: 5,  name: "Priya R.",    role: "Full Stack Dev",        teaching: "Node.js, Express",      learning: "Machine Learning",   match: 91, type: 'swap', rating: 4.7 },
  { id: 6,  name: "Arjun D.",    role: "Mobile Dev",            teaching: "Flutter, Dart",         learning: "UI/UX Design",       match: 82, type: 'swap', rating: 4.3 },
  { id: 7,  name: "Meera T.",    role: "Content Strategist",    teaching: "SEO, Copywriting",      learning: "Python",             match: 65, type: 'swap', rating: 4.0 },
  { id: 8,  name: "James L.",    role: "DevOps Engineer",       teaching: "Docker, Kubernetes",    learning: "React",              match: 78, type: 'swap', rating: 4.6 },
  { id: 9,  name: "Nisha P.",    role: "Pro Musician",          teaching: "Guitar, Music Theory",  learning: "Video Editing",      match: 60, type: 'swap', rating: 4.4 },
  { id: 10, name: "Kiran B.",    role: "Finance Analyst",       teaching: "Excel, Finance (Paid)", learning: "None",               match: null, type: 'paid', price: "₹150/hr", rating: 4.2 },
  { id: 11, name: "Siddharth V.",role: "AI Researcher",         teaching: "TensorFlow, PyTorch",   learning: "Public Speaking",    match: 93, type: 'swap', rating: 4.9 },
  { id: 12, name: "Ananya G.",   role: "UX Designer",           teaching: "Figma, Prototyping",    learning: "JavaScript",         match: 85, type: 'swap', rating: 4.6 },
  { id: 13, name: "Rohit K.",    role: "Backend Developer",     teaching: "Django, REST APIs",     learning: "Cloud (AWS)",        match: 77, type: 'swap', rating: 4.3 },
  { id: 14, name: "Divya S.",    role: "Digital Marketer",      teaching: "Social Media, Ads",     learning: "Basic Coding",       match: 55, type: 'swap', rating: 4.0 },
  { id: 15, name: "Amrit N.",    role: "Game Developer",        teaching: "Unity, C#",             learning: "3D Modelling",       match: 80, type: 'swap', rating: 4.5 },
  { id: 16, name: "Fatima Z.",   role: "Cybersecurity Expert",  teaching: "Ethical Hacking (Paid)","learning": "None",             match: null, type: 'paid', price: "₹300/hr", rating: 5.0 },
];

export function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = MOCK_USERS.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.teaching.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.learning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-page animate-fade-in">
      <div className="search-header">
        <h1>Smart AI Matching</h1>
        <p>Find the perfect skill partner or pro teacher based on your goals.</p>
        
        <div className="search-bar-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search skills, people, or fields..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="filter-btn" onClick={() => alert('Advanced filters panel coming soon!')}><Filter size={18} /> Filters</Button>
        </div>
      </div>

      <div className="search-results">
        {filteredUsers.length === 0 ? (
          <div className="text-center w-100" style={{ padding: '2rem', gridColumn: '1 / -1' }}>
            <p>No skill partners found matching "{searchTerm}".</p>
          </div>
        ) : filteredUsers.map(user => (
          <Card key={user.id} hoverable className="user-match-card">
            <div className="user-card-header">
              <div className="user-avatar">{user.name.charAt(0)}</div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <span className="user-role">{user.role}</span>
              </div>
              {user.match && <div className="match-badge">{user.match}% Match</div>}
            </div>
            
            <div className="user-skills">
              <div className="skill-row">
                <span className="skill-label">Can Teach:</span>
                <span className="skill-tags">{user.teaching}</span>
              </div>
              <div className="skill-row">
                <span className="skill-label">Wants to Learn:</span>
                <span className="skill-tags">{user.learning}</span>
              </div>
            </div>

            <div className="user-card-footer">
              <div className="rating">
                <Star size={16} className="star-icon" /> {user.rating} (12 reviews)
              </div>
              {user.type === 'paid' ? (
                <div className="paid-tag">{user.price}</div>
              ) : (
                <div className="free-tag">Skill Swap</div>
              )}
            </div>

            <Button variant="primary" className="connect-btn" onClick={() => alert(`Opening secure chat connection to ${user.name}...`)}>Connect & Message</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
