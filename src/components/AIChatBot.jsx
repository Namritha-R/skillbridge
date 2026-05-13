import React, { useState } from 'react';

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Hello! I am your SkillBridge assistant. How can I help you today?', isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { text: input, isBot: false }]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let botResponse = 'I am a mock AI assistant. I can help you find tutors or understand how the platform works!';
      
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('tutor') || lowerInput.includes('find')) {
        botResponse = 'You can find tutors on the "Discover" page. Use the search bar to find specific skills!';
      } else if (lowerInput.includes('pay') || lowerInput.includes('payment')) {
        botResponse = 'Payments are handled securely via Razorpay. You can pay when booking a session.';
      } else if (lowerInput.includes('session') || lowerInput.includes('video')) {
        botResponse = 'Sessions happen via live video calls using Jitsi Meet. You will get a link after booking.';
      }

      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: 'var(--accent-primary)',
          color: 'white',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          cursor: 'pointer',
          zIndex: 1000,
          fontSize: '1.5rem',
          transition: 'transform 0.2s ease'
        }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        🤖
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '6rem',
          right: '2rem',
          width: '350px',
          height: '450px',
          backgroundColor: 'var(--surface)',
          borderRadius: '1rem',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1000,
          border: '1px solid var(--border)',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'white',
            padding: '1rem',
            fontWeight: '700',
            fontFamily: 'var(--font-heading)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>SkillBridge AI Guide</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)}>✕</span>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            padding: '1rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            backgroundColor: 'var(--bg-primary)'
          }}>
            {messages.map((msg, index) => (
              <div key={index} style={{
                alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                backgroundColor: msg.isBot ? 'white' : 'var(--accent-primary)',
                color: msg.isBot ? 'var(--text-dark)' : 'white',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                maxWidth: '80%',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                fontSize: '0.9rem',
                lineHeight: '1.4'
              }}>
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{
            padding: '1rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: '0.5rem',
            backgroundColor: 'var(--surface)'
          }}>
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              style={{
                flex: 1,
                padding: '0.5rem',
                borderRadius: '0.25rem',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-primary)',
                fontSize: '0.9rem'
              }}
            />
            <button 
              onClick={handleSend}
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
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatBot;
