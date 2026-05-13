import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Mock data (same as Discover page for consistency)
const mockTutors = {
  '1': {
    name: 'Aarav Sharma',
    skills: ['Mathematics', 'Physics'],
    languages: ['English', 'Hindi'],
    price: 500,
    rating: 4.8,
    bio: 'IIT graduate with 5 years of teaching experience. I specialize in competitive exam preparation and building strong foundations in core concepts.',
    photo: 'https://via.placeholder.com/150',
    availability: ['Mon 10:00 AM', 'Mon 02:00 PM', 'Wed 11:00 AM', 'Fri 04:00 PM'],
    reviews: [
      { id: '1', userName: 'Amit K.', rating: 5, comment: 'Excellent teacher! Cleared all my doubts in calculus.', date: '2026-05-01' },
      { id: '2', userName: 'Neha S.', rating: 4, comment: 'Very patient and explaining style is good.', date: '2026-04-15' }
    ]
  },
  '2': {
    name: 'Priya Patel',
    skills: ['Guitar', 'Music Theory'],
    languages: ['English', 'Gujarati'],
    price: 800,
    rating: 4.9,
    bio: 'Professional musician and certified tutor. I have been playing guitar for 12 years and teaching for 6. All levels welcome!',
    photo: 'https://via.placeholder.com/150',
    availability: ['Tue 04:00 PM', 'Thu 04:00 PM', 'Sat 10:00 AM'],
    reviews: [
      { id: '1', userName: 'Rohan M.', rating: 5, comment: 'Great energy! I learned my first song in 2 weeks.', date: '2026-05-05' }
    ]
  },
  '3': {
    name: 'Rahul Verma',
    skills: ['Python', 'Web Development'],
    languages: ['English'],
    price: 600,
    rating: 4.5,
    bio: 'Software engineer teaching coding to beginners. Let\'s build projects together and learn the practical way.',
    photo: 'https://via.placeholder.com/150',
    availability: ['Sat 11:00 AM', 'Sun 11:00 AM', 'Sun 03:00 PM'],
    reviews: []
  }
};

const TutorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const tutor = mockTutors[id];
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!tutor) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Tutor not found.</div>;
  }

  const handleBooking = () => {
    if (!selectedSlot) {
      alert('Please select an availability slot first.');
      return;
    }
    setShowModal(true);
  };

  const confirmBooking = async () => {
    setIsProcessing(true);
    try {
      // 1. Create Order in Backend
      const response = await fetch('http://localhost:5000/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: tutor.price, currency: 'INR' })
      });
      const order = await response.json();

      // 2. Simulate Razorpay Checkout Modal
      const userProceeded = window.confirm(`[MOCK PAYMENT]
Order ID: ${order.id}
Amount: ₹${order.amount}
Tutor: ${tutor.name}

Click OK to simulate successful payment.`);

      if (userProceeded) {
        // 3. Verify Payment in Backend
        const verifyResponse = await fetch('http://localhost:5000/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: order.id,
            razorpay_payment_id: `pay_mock_${Date.now()}`,
            razorpay_signature: 'mock_signature'
          })
        });
        const verifyData = await verifyResponse.json();

        if (verifyData.success) {
          alert('Payment Successful! Your session is booked.');
          setShowModal(false);
          // Redirect to session page (mock booking ID)
          navigate(`/session/${order.id}`);
        } else {
          alert('Payment verification failed.');
        }
      } else {
        alert('Payment cancelled.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('An error occurred during booking.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '2rem' }}>
      <div className="glass" style={{ 
        maxWidth: '800px', 
        margin: '0 auto', 
        backgroundColor: 'var(--surface)',
        padding: '2.5rem'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <img src={tutor.photo} alt={tutor.name} style={{ width: '120px', height: '120px', borderRadius: '50%' }} />
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
              {tutor.name}
            </h1>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.2rem' }}>
                ★ {tutor.rating}
              </div>
              <span style={{ 
                backgroundColor: 'rgba(109, 31, 54, 0.1)', 
                color: 'var(--accent-primary)', 
                padding: '0.25rem 0.5rem', 
                borderRadius: '0.25rem',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                Group Session
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                5/10 spots left
              </span>
            </div>
            <div style={{ fontWeight: '700', fontSize: '1.5rem', color: 'var(--accent-primary)' }}>
              ₹{tutor.price}/hr
            </div>
          </div>
        </div>

        {/* Bio */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>About Me</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{tutor.bio}</p>
        </div>

        {/* Skills & Languages */}
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {tutor.skills.map(skill => (
                <span key={skill} style={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  color: 'var(--accent-primary)', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '0.25rem',
                  fontWeight: '500'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>Languages</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {tutor.languages.map(lang => (
                <span key={lang} style={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  color: 'var(--text-secondary)', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '0.25rem',
                  fontWeight: '500'
                }}>
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Availability */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Available Slots</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
            {tutor.availability.map(slot => (
              <button 
                key={slot} 
                onClick={() => setSelectedSlot(slot)}
                style={{ 
                  backgroundColor: selectedSlot === slot ? 'var(--accent-primary)' : 'var(--bg-primary)', 
                  color: selectedSlot === slot ? 'white' : 'var(--text-dark)', 
                  padding: '0.75rem', 
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border)',
                  fontWeight: '600',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', marginBottom: '2rem' }}>
          <button 
            onClick={handleBooking}
            style={{ 
              flex: '2',
              backgroundColor: 'var(--accent-primary)', 
              color: 'white', 
              padding: '1rem', 
              borderRadius: '0.5rem',
              border: 'none',
              fontWeight: '700',
              fontSize: '1.1rem',
              cursor: 'pointer'
            }}
          >
            Book a Session
          </button>
          <button 
            onClick={() => navigate(`/chat/${id}`)}
            style={{ 
              flex: '1',
              backgroundColor: 'var(--bg-primary)', 
              color: 'var(--text-dark)', 
              padding: '1rem', 
              borderRadius: '0.5rem',
              border: '1px solid var(--border)',
              fontWeight: '700',
              fontSize: '1.1rem',
              cursor: 'pointer'
            }}
          >
            Message
          </button>
        </div>

        {/* Reviews Section */}
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Reviews</h2>
          {tutor.reviews.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No reviews yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {tutor.reviews.map(review => (
                <div key={review.id} style={{ 
                  padding: '1rem', 
                  border: '1px solid var(--border)', 
                  borderRadius: '0.5rem',
                  backgroundColor: 'var(--bg-primary)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>{review.userName}</span>
                    <span style={{ color: 'var(--accent)', fontWeight: '700' }}>{'★'.repeat(review.rating)}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{review.comment}</p>
                  <small style={{ color: 'var(--text-secondary)', display: 'block', marginTop: '0.5rem', textAlign: 'right' }}>
                    {review.date}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div className="glass" style={{
            backgroundColor: 'var(--surface)',
            padding: '2rem',
            borderRadius: '0.5rem',
            maxWidth: '500px',
            width: '90%'
          }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Confirm Booking</h2>
            <p style={{ marginBottom: '0.5rem' }}><strong>Tutor:</strong> {tutor.name}</p>
            <p style={{ marginBottom: '0.5rem' }}><strong>Slot:</strong> {selectedSlot}</p>
            <p style={{ marginBottom: '1.5rem' }}><strong>Amount:</strong> ₹{tutor.price}</p>
            
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Message for Tutor (Optional)</label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What do you want to learn?"
              style={{ 
                width: '100%', 
                padding: '0.5rem', 
                borderRadius: '0.25rem', 
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-primary)',
                marginBottom: '1.5rem',
                minHeight: '100px'
              }}
            />

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowModal(false)}
                style={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  color: 'var(--text-dark)', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '0.25rem',
                  border: '1px solid var(--border)',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button 
                onClick={confirmBooking}
                disabled={isProcessing}
                style={{ 
                  backgroundColor: 'var(--accent-primary)', 
                  color: 'white', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '0.25rem',
                  border: 'none',
                  fontWeight: '600',
                  cursor: 'pointer',
                  opacity: isProcessing ? 0.7 : 1
                }}
              >
                {isProcessing ? 'Processing...' : 'Proceed to Pay'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorProfile;
