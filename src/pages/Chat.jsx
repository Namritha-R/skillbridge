import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Chat = () => {
  const { tutorId } = useParams();
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const learnerId = currentUser?.uid || 'learner_1';
  const chatId = `${learnerId}_${tutorId}`;
  const backendUrl = 'http://localhost:5000';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch messages
  const fetchMessages = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/chats/${chatId}`);
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  useEffect(() => {
    fetchMessages();
    // Poll for new messages every 3 seconds
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [chatId]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      senderId: learnerId,
      senderName: currentUser?.email || 'Learner',
      text: newMessage.trim()
    };

    try {
      const response = await fetch(`${backendUrl}/api/chats/${chatId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(messageData)
      });

      if (response.ok) {
        setNewMessage('');
        fetchMessages(); // Refresh messages immediately
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to send message.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '2rem' }}>
      <div className="glass" style={{ 
        maxWidth: '600px', 
        margin: '0 auto', 
        backgroundColor: 'var(--surface)',
        height: '70vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Chat Header */}
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-dark)' }}>Chat with Tutor</h2>
          <small style={{ color: 'var(--text-secondary)' }}>Chat ID: {chatId}</small>
        </div>

        {/* Messages List */}
        <div style={{ flex: '1', overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {messages.map(msg => {
            const isMe = msg.senderId === learnerId;
            return (
              <div key={msg.id} style={{ 
                alignSelf: isMe ? 'flex-end' : 'flex-start',
                backgroundColor: isMe ? 'var(--accent-primary)' : 'var(--bg-primary)',
                color: isMe ? 'white' : 'var(--text-dark)',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                maxWidth: '70%',
                wordBreak: 'break-word'
              }}>
                <div style={{ fontSize: '0.75rem', marginBottom: '0.25rem', opacity: 0.8 }}>
                  {isMe ? 'You' : msg.senderName}
                </div>
                <div>{msg.text}</div>
                <div style={{ fontSize: '0.6rem', textAlign: 'right', marginTop: '0.25rem', opacity: 0.8 }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            style={{ 
              flex: '1', 
              padding: '0.75rem', 
              borderRadius: '0.25rem', 
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-primary)'
            }}
          />
          <button type="submit" style={{ 
            backgroundColor: 'var(--accent-primary)', 
            color: 'white', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '0.25rem',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
