import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Star, X, CheckCircle } from 'lucide-react';
import './UpiPayPage.css';

const PAID_TEACHERS = [
  { id: 1,  name: "Sarah K.",     role: "Pro Designer",          teaching: "Figma, Adobe XD, UI Design",    price: "₹200/hr", rating: 4.9, upi: "sarah.design@upi",    reviews: 84 },
  { id: 2,  name: "Kiran B.",     role: "Finance Analyst",       teaching: "Excel, Finance, Stock Market",  price: "₹150/hr", rating: 4.2, upi: "kiran.finance@upi",   reviews: 36 },
  { id: 3,  name: "Fatima Z.",    role: "Cybersecurity Expert",  teaching: "Ethical Hacking, Network Security", price: "₹300/hr", rating: 5.0, upi: "fatima.cyber@upi",    reviews: 112 },
  { id: 4,  name: "Aakash M.",   role: "IIT Professor",         teaching: "Physics, Mathematics, JEE Prep", price: "₹500/hr", rating: 4.8, upi: "aakash.iit@upi",     reviews: 210 },
  { id: 5,  name: "Leena R.",    role: "Language Tutor",        teaching: "French, Spanish, English",       price: "₹100/hr", rating: 4.6, upi: "leena.lang@upi",     reviews: 67 },
  { id: 6,  name: "Dev P.",      role: "Guitar & Music Coach",  teaching: "Guitar, Piano, Music Theory",    price: "₹250/hr", rating: 4.7, upi: "dev.music@upi",      reviews: 49 },
];

export function UpiPayPage() {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState('list'); // 'list' | 'confirm' | 'success'
  const [hours, setHours] = useState(1);

  const openModal = (teacher) => {
    setSelected(teacher);
    setStep('confirm');
  };

  const handlePay = () => {
    setStep('success');
  };

  const closeModal = () => {
    setSelected(null);
    setStep('list');
    setHours(1);
  };

  const total = selected ? parseInt(selected.price.replace(/[^0-9]/g, '')) * hours : 0;

  return (
    <div className="upi-page animate-fade-in">
      <div className="upi-header">
        <h1>Learn from Experts</h1>
        <p>Book paid sessions with verified professional teachers. Pay instantly via UPI.</p>
      </div>

      <div className="teachers-grid">
        {PAID_TEACHERS.map(t => (
          <Card key={t.id} hoverable className="teacher-card">
            <div className="teacher-avatar">{t.name.charAt(0)}</div>
            <h3 className="teacher-name">{t.name}</h3>
            <span className="teacher-role">{t.role}</span>
            <p className="teacher-skills">{t.teaching}</p>
            <div className="teacher-meta">
              <span className="teacher-rating"><Star size={14} className="star-inline" /> {t.rating} ({t.reviews} reviews)</span>
              <span className="teacher-price">{t.price}</span>
            </div>
            <Button variant="primary" className="book-btn" onClick={() => openModal(t)}>
              Book &amp; Pay via UPI
            </Button>
          </Card>
        ))}
      </div>

      {/* Payment Modal */}
      {selected && step === 'confirm' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="payment-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            <h2>Book a Session</h2>
            <p className="modal-teacher">with <strong>{selected.name}</strong> — {selected.role}</p>

            <div className="hours-selector">
              <label>Number of Hours</label>
              <div className="hours-controls">
                <button onClick={() => setHours(h => Math.max(1, h - 1))}>−</button>
                <span>{hours}</span>
                <button onClick={() => setHours(h => h + 1)}>+</button>
              </div>
            </div>

            <div className="payment-summary">
              <div className="summary-row"><span>Rate</span><span>{selected.price}</span></div>
              <div className="summary-row"><span>Hours</span><span>{hours}</span></div>
              <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
            </div>

            <div className="upi-id-box">
              <p>Send <strong>₹{total}</strong> to UPI ID:</p>
              <code className="upi-id">{selected.upi}</code>
              <p className="upi-note">After payment, click "Confirm Payment" to notify the teacher.</p>
            </div>

            <div className="upi-apps">
              <span>Pay via:</span>
              <div className="upi-app-icons">
                <div className="upi-app">GPay</div>
                <div className="upi-app">PhonePe</div>
                <div className="upi-app">Paytm</div>
                <div className="upi-app">BHIM</div>
              </div>
            </div>

            <Button variant="primary" className="pay-btn" onClick={handlePay}>
              ✓ Confirm Payment Done
            </Button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {step === 'success' && selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="payment-modal success-modal" onClick={e => e.stopPropagation()}>
            <CheckCircle size={60} className="success-icon" />
            <h2>Payment Confirmed!</h2>
            <p>Your session with <strong>{selected.name}</strong> has been booked.</p>
            <p className="success-sub">The teacher will reach out to you shortly to schedule your {hours} hour(s) session.</p>
            <Button variant="primary" onClick={closeModal}>Back to Teachers</Button>
          </div>
        </div>
      )}
    </div>
  );
}
