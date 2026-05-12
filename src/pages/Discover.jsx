import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock data for tutors
const mockTutors = [
  {
    id: '1',
    name: 'Aarav Sharma',
    skills: ['Mathematics', 'Physics'],
    languages: ['English', 'Hindi'],
    price: 500,
    rating: 4.8,
    bio: 'IIT graduate with 5 years of teaching experience.',
    photo: 'https://via.placeholder.com/150'
  },
  {
    id: '2',
    name: 'Priya Patel',
    skills: ['Guitar', 'Music Theory'],
    languages: ['English', 'Gujarati'],
    price: 800,
    rating: 4.9,
    bio: 'Professional musician and certified tutor.',
    photo: 'https://via.placeholder.com/150'
  },
  {
    id: '3',
    name: 'Rahul Verma',
    skills: ['Python', 'Web Development'],
    languages: ['English'],
    price: 600,
    rating: 4.5,
    bio: 'Software engineer teaching coding to beginners.',
    photo: 'https://via.placeholder.com/150'
  }
];

const Discover = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const navigate = useNavigate();

  // Extract unique skills from mock data
  const allSkills = [...new Set(mockTutors.flatMap(t => t.skills))];

  // Filter logic
  const filteredTutors = mockTutors.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tutor.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = selectedSkill === '' || tutor.skills.includes(selectedSkill);
    const matchesPrice = maxPrice === '' || tutor.price <= parseFloat(maxPrice);
    
    return matchesSearch && matchesSkill && matchesPrice;
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', marginBottom: '2rem', color: 'var(--text-dark)' }}>
        Find Your Perfect Tutor
      </h1>

      {/* Filters Bar */}
      <div className="glass" style={{ 
        padding: '1.5rem', 
        display: 'flex', 
        gap: '1rem', 
        flexWrap: 'wrap',
        backgroundColor: 'var(--surface)',
        marginBottom: '2rem'
      }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Search</label>
          <input 
            type="text" 
            placeholder="Search by name or bio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '0.5rem', 
              borderRadius: '0.25rem', 
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-primary)'
            }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Skill</label>
          <select 
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            style={{ 
              padding: '0.5rem', 
              borderRadius: '0.25rem', 
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-primary)'
            }}
          >
            <option value="">All Skills</option>
            {allSkills.map(skill => (
              <option key={skill} value={skill}>{skill}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Max Price (INR)</label>
          <input 
            type="number" 
            placeholder="e.g. 1000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={{ 
              padding: '0.5rem', 
              borderRadius: '0.25rem', 
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-primary)'
            }}
          />
        </div>
      </div>

      {/* Tutor Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        {filteredTutors.map(tutor => (
          <div key={tutor.id} className="glass" style={{ 
            padding: '1.5rem', 
            backgroundColor: 'var(--surface)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <img src={tutor.photo} alt={tutor.name} style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
                <div>
                  <h3 style={{ color: 'var(--text-dark)' }}>{tutor.name}</h3>
                  <div style={{ color: 'var(--accent)', fontWeight: '600' }}>★ {tutor.rating}</div>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>{tutor.bio}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                {tutor.skills.map(skill => (
                  <span key={skill} style={{ 
                    backgroundColor: 'var(--bg-primary)', 
                    color: 'var(--accent-primary)', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '0.25rem',
                    fontSize: '0.8rem',
                    fontWeight: '500'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <div style={{ fontWeight: '700', color: 'var(--text-dark)' }}>₹{tutor.price}/hr</div>
              <button 
                onClick={() => navigate(`/tutor/${tutor.id}`)}
                style={{ 
                  backgroundColor: 'var(--accent-primary)', 
                  color: 'white', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '0.25rem',
                  border: 'none',
                  fontWeight: '600'
                }}
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredTutors.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          No tutors found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default Discover;
