import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const ProfileSetup = () => {
  const { currentUser } = useAuth();
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserRole = async () => {
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        }
      }
    };
    fetchUserRole();
  }, [currentUser]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "users", currentUser.uid);
      const updates = {
        bio: bio,
        skills: skills.split(',').map(s => s.trim()), // Save as array
        profileComplete: true
      };
      
      if (role === 'tutor') {
        updates.price = parseFloat(price);
      }
      
      await updateDoc(docRef, updates);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: 'var(--bg-primary)'
    }}>
      <div className="glass" style={{ 
        padding: '2.5rem', 
        width: '100%', 
        maxWidth: '500px',
        backgroundColor: 'var(--surface)'
      }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', fontFamily: 'var(--font-heading)' }}>
          Complete Your Profile
        </h2>
        
        {error && <p style={{ color: 'red', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</p>}
        
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Bio</label>
            <textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                borderRadius: '0.5rem', 
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-primary)',
                minHeight: '100px'
              }}
              placeholder="Tell us about yourself..."
              required 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              Skills (comma separated)
            </label>
            <input 
              type="text" 
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                borderRadius: '0.5rem', 
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-primary)'
              }}
              placeholder="e.g. Guitar, Math, Yoga"
              required 
            />
          </div>
          
          {role === 'tutor' && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                Price per hour (INR)
              </label>
              <input 
                type="number" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '0.75rem', 
                  borderRadius: '0.5rem', 
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--bg-primary)'
                }}
                placeholder="e.g. 500"
                required={role === 'tutor'} 
              />
            </div>
          )}
          
          <button type="submit" style={{ 
            backgroundColor: 'var(--accent-primary)', 
            color: 'white', 
            padding: '0.75rem', 
            borderRadius: '0.5rem',
            border: 'none',
            fontWeight: '600',
            marginTop: '1rem'
          }}>
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
