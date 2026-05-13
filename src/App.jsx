import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileSetup from './pages/ProfileSetup';
import Discover from './pages/Discover';
import TutorProfile from './pages/TutorProfile';
import Chat from './pages/Chat';
import Dashboard from './pages/Dashboard';
import Session from './pages/Session';
import AIChatBot from './components/AIChatBot';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/tutor/:id" element={<TutorProfile />} />
          <Route path="/chat/:tutorId" element={<Chat />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/session/:bookingId" element={<Session />} />
        </Routes>
        
        {/* Floating AI ChatBot visible on all pages */}
        <AIChatBot />
      </div>
    </Router>
  );
}

export default App;
