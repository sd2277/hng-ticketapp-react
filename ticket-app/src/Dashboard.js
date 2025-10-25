import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const session = localStorage.getItem('ticketapp_session');

  useEffect(() => {
    if (!session) {
      navigate('/auth/login');
    }
  }, [navigate, session]);

  const handleLogout = () => {
    localStorage.removeItem('ticketapp_session');
    navigate('/auth/login');
  };

  // Mock ticket data
  const tickets = [
    { id: 1, title: 'Issue 1', status: 'open' },
    { id: 2, title: 'Issue 2', status: 'in_progress' },
    { id: 3, title: 'Issue 3', status: 'closed' },
  ];

  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === 'open').length;
  const resolvedTickets = tickets.filter(t => t.status === 'closed').length;

  return (
    <div className="dashboard-container">
      <header>
        <h2>Dashboard</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <section className="stats">
        <div className="stat-card">Total Tickets: {totalTickets}</div>
        <div className="stat-card">Open Tickets: {openTickets}</div>
        <div className="stat-card">Resolved Tickets: {resolvedTickets}</div>
      </section>
      <button onClick={() => navigate('/tickets')}>Manage Tickets</button>
    </div>
  );
}

export default Dashboard;