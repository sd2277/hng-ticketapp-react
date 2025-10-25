import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-container">
      <header className="hero">
        <div className="hero-content">
          <h1>Ticket Hub</h1>
          <p className="tagline">Streamline Your Ticket Management Today</p>
          <p>Effortlessly track, manage, and resolve tickets with our intuitive platform.</p>
          <div className="cta-buttons">
            <Link to="/auth/login"><button>Login</button></Link>
            <Link to="/auth/signup"><button>Signup</button></Link>
          </div>
        </div>
      </header>
      <main className="features">
        <div className="feature-card">
          <h3>Real-Time Updates</h3>
          <p>Get instant notifications on ticket status changes.</p>
        </div>
        <div className="feature-card">
          <h3>Efficient Tracking</h3>
          <p>Monitor all tickets in one centralized dashboard.</p>
        </div>
        <div className="feature-card">
          <h3>Easy Resolution</h3>
          <p>Resolve issues quickly with our guided workflow.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Access</h3>
          <p>Protect your data with robust authentication.</p>
        </div>
      </main>
      <footer>
        <p>&copy; 2025 Ticket App</p>
      </footer>
    </div>
  );
}

export default LandingPage;