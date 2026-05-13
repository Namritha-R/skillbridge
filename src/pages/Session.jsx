import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Tldraw } from 'tldraw';
import { useSyncDemo } from '@tldraw/sync';
import 'tldraw/tldraw.css';

const Session = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  // Unique room ID for the whiteboard based on booking ID
  const store = useSyncDemo({ roomId: `skillbridge_${bookingId || 'default'}` });

  // Fallback room name if bookingId is missing
  const roomName = `skillbridge_session_${bookingId || 'test'}`;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)' }}>
      {/* Header */}
      <div style={{ 
        padding: '1rem 2rem', 
        backgroundColor: 'var(--surface)', 
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
            Live Session
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Room: {roomName}</p>
        </div>
        <button 
          onClick={() => {
            const confirmEnd = window.confirm('Are you sure you want to end the session?');
            if (confirmEnd) {
              navigate('/dashboard');
            }
          }}
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          End Session
        </button>
      </div>

      {/* Main Content Area - Split Screen */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* Left Side: Jitsi Video (Iframe) */}
        <div style={{ flex: 1, borderRight: '1px solid var(--border)', position: 'relative' }}>
          <iframe 
            src={`https://meet.jit.si/${roomName}`}
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            style={{ 
              width: '100%', 
              height: '100%', 
              border: 'none' 
            }}
            title="Jitsi Meet Video Session"
          />
        </div>

        {/* Right Side: Interactive Whiteboard (Tldraw) */}
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
            <Tldraw store={store} />
          </div>
          {/* Label overlay to remind users it's collaborative */}
          <div style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            backgroundColor: 'rgba(255,255,255,0.8)',
            padding: '0.25rem 0.5rem',
            borderRadius: '0.25rem',
            fontSize: '0.8rem',
            fontWeight: '600',
            color: 'var(--text-secondary)',
            zIndex: 100, // Ensure it's above tldraw UI if needed
            border: '1px solid var(--border)'
          }}>
            Collaborative Board
          </div>
        </div>
      </div>
    </div>
  );
};

export default Session;
