import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './TicketManagement.css';

function TicketManagement() {
  const navigate = useNavigate();
  const session = localStorage.getItem('ticketapp_session');

  const [tickets, setTickets] = useState(() => {
    const savedTickets = localStorage.getItem('tickets');
    return savedTickets ? JSON.parse(savedTickets) : [
      { id: 1, title: 'Issue 1', status: 'open' },
      { id: 2, title: 'Issue 2', status: 'in_progress' },
      { id: 3, title: 'Issue 3', status: 'closed' },
    ];
  });
  const [newTicket, setNewTicket] = useState({ title: '', status: 'open' });
  const [editTicket, setEditTicket] = useState(null);

  useEffect(() => {
    if (!session) {
      navigate('/auth/login');
    }
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }, [navigate, session, tickets]);

  const handleAddTicket = (e) => {
    e.preventDefault();
    if (newTicket.title.trim()) {
      setTickets([...tickets, { id: Date.now(), ...newTicket }]);
      setNewTicket({ title: '', status: 'open' });
    }
  };

  const handleDeleteTicket = (id) => {
    setTickets(tickets.filter(ticket => ticket.id !== id));
  };

  const handleEditTicket = (ticket) => {
    setEditTicket(ticket);
    setNewTicket({ title: ticket.title, status: ticket.status });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (newTicket.title.trim()) {
      setTickets(tickets.map(t => t.id === editTicket.id ? { ...t, ...newTicket } : t));
      setNewTicket({ title: '', status: 'open' });
      setEditTicket(null);
    }
  };

  return (
    <div className="ticket-container">
      <header>
        <h2>Ticket Management</h2>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </header>
      <form onSubmit={editTicket ? handleSaveEdit : handleAddTicket} className="ticket-form">
        <input
          type="text"
          value={newTicket.title}
          onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
          placeholder={editTicket ? 'Edit ticket title' : 'Enter ticket title'}
          required
        />
        <select
          value={newTicket.status}
          onChange={(e) => setNewTicket({ ...newTicket, status: e.target.value })}
        >
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        <button type="submit">{editTicket ? 'Save' : 'Add Ticket'}</button>
        {editTicket && <button onClick={() => setEditTicket(null)}>Cancel</button>}
      </form>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>{ticket.title}</td>
              <td>
                <span className={`status ${ticket.status}`}>
                  {ticket.status.replace('_', ' ')}
                </span>
              </td>
              <td>
                <button onClick={() => handleEditTicket(ticket)}>Edit</button>
                <button onClick={() => handleDeleteTicket(ticket.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TicketManagement;