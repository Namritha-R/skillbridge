import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Session = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  // Generate a unique room name based on booking ID
  const roomName = `skillbridge_session_${bookingId}`;
  const jitsiUrl = `https://meet.jit.si/${roomName}`;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '2rem' }}>
      <div className="glass" style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        backgroundColor: 'var(--surface)',
        padding: '2rem',
        height: '80vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-dark)' }}>Live Session</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Room: {roomName}</p>
          </div>
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to leave the session?')) {
                navigate('/dashboard');
              }
            }}
            style={{ 
              backgroundColor: 'var(--accent-primary)', 
              color: 'white', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '0.25rem',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            End Session
          </button>
        </div>

        {/* Jitsi Meet Iframe */}
        <div style={{ flex: '1', width: '100%', borderRadius: '0.5rem', overflow: 'hidden', border: '1px solid var(--border)' }}>
          <iframe 
            src={jitsiUrl} 
            allow="camera; microphone; fullscreen; display-capture"
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Session;
