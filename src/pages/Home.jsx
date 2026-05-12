import React from 'react';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Navbar */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '1.5rem 2rem',
        borderBottom: '1px solid var(--border)',
        backgroundColor: 'var(--surface)'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)' }}>
          SkillBridge
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <a href="#features" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Features</a>
          <a href="#about" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>About</a>
          <button style={{ 
            backgroundColor: 'var(--accent-primary)', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: '0.5rem',
            border: 'none',
            fontWeight: '600'
          }}>
            Login / Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '5rem 2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          marginBottom: '1rem', 
          fontFamily: 'var(--font-heading)',
          color: 'var(--text-dark)'
        }}>
          Learn Any Skill. <span style={{ color: 'var(--accent-primary)' }}>1-on-1.</span>
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-secondary)', 
          maxWidth: '600px',
          marginBottom: '2.5rem'
        }}>
          Connect with expert tutors across India for live, interactive sessions tailored to your schedule.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ 
            backgroundColor: 'var(--accent-primary)', 
            color: 'white', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '0.5rem',
            border: 'none',
            fontWeight: '600',
            fontSize: '1rem'
          }}>
            Find a Tutor
          </button>
          <button style={{ 
            backgroundColor: 'transparent', 
            color: 'var(--accent-primary)', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '0.5rem',
            border: '2px solid var(--accent-primary)',
            fontWeight: '600',
            fontSize: '1rem'
          }}>
            Become a Tutor
          </button>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" style={{ 
        padding: '4rem 2rem', 
        backgroundColor: 'var(--surface)',
        borderTop: '1px solid var(--border)'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontFamily: 'var(--font-heading)' }}>
          Why Choose SkillBridge?
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Card 1 */}
          <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
            <h3 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Live 1-on-1</h3>
            <p style={{ color: 'var(--text-secondary)' }}>No pre-recorded videos. Learn in real-time with direct interaction.</p>
          </div>
          {/* Card 2 */}
          <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
            <h3 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Flexible Timing</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Book sessions at times that are mutually convenient for you and the tutor.</p>
          </div>
          {/* Card 3 */}
          <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
            <h3 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Secure Payments</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Escrow-like system ensures your money is safe until the session is complete.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
