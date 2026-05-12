import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Mock data for testing
  const userRole = 'learner'; // or 'tutor'
  
  const mockLearnerData = {
    upcomingSessions: [
      { id: '1', tutorName: 'Aarav Sharma', skill: 'Mathematics', time: 'Mon 10:00 AM', status: 'Confirmed' }
    ],
    recentChats: [
      { id: '1', name: 'Aarav Sharma', lastMessage: 'See you on Monday!', time: '10:30 AM' }
    ]
  };

  const mockTutorData = {
    earnings: 1500,
    upcomingSessions: [
      { id: '1', learnerName: 'John Doe', skill: 'Mathematics', time: 'Mon 10:00 AM', status: 'Confirmed' }
    ],
    recentChats: [
      { id: '1', name: 'John Doe', lastMessage: 'See you on Monday!', time: '10:30 AM' }
    ]
  };

  const data = userRole === 'tutor' ? mockTutorData : mockLearnerData;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', marginBottom: '2rem', color: 'var(--text-dark)' }}>
        Dashboard ({userRole === 'tutor' ? 'Tutor' : 'Learner'})
      </h1>

      {userRole === 'tutor' && (
        <div className="glass" style={{ padding: '1.5rem', backgroundColor: 'var(--surface)', marginBottom: '2rem' }}>
          <h3 style={{ color: 'var(--text-secondary)' }}>Total Earnings</h3>
          <h2 style={{ color: 'var(--accent-primary)', fontSize: '2rem' }}>₹{data.earnings}</h2>
        </div>
      )}

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Upcoming Sessions */}
        <div className="glass" style={{ flex: '2', minWidth: '300px', padding: '1.5rem', backgroundColor: 'var(--surface)' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Upcoming Sessions</h2>
          {data.upcomingSessions.map(session => (
            <div key={session.id} style={{ 
              padding: '1rem', 
              border: '1px solid var(--border)', 
              borderRadius: '0.5rem',
              backgroundColor: 'var(--bg-primary)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <div>
                <h3 style={{ color: 'var(--text-dark)' }}>{userRole === 'tutor' ? session.learnerName : session.tutorName}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{session.skill} • {session.time}</p>
              </div>
              <span style={{ 
                backgroundColor: 'rgba(0, 128, 0, 0.1)', 
                color: 'green', 
                padding: '0.25rem 0.5rem', 
                borderRadius: '0.25rem',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                {session.status}
              </span>
            </div>
          ))}
        </div>

        {/* Recent Chats */}
        <div className="glass" style={{ flex: '1', minWidth: '250px', padding: '1.5rem', backgroundColor: 'var(--surface)' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Recent Chats</h2>
          {data.recentChats.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => navigate(`/chat/${chat.id}`)}
              style={{ 
                padding: '1rem', 
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <h4 style={{ color: 'var(--text-dark)' }}>{chat.name}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '150px' }}>
                  {chat.lastMessage}
                </p>
              </div>
              <small style={{ color: 'var(--text-secondary)' }}>{chat.time}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
