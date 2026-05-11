import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import Modal from '../Modal/Modal';
import './SignInModal.css';

const SignInModal = ({ isOpen, onClose, onSwitchToSignUp }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please provide email and password');
      return;
    }
    setLoading(true);
    try {
      const user = await login(formData.email, formData.password);
      onClose();
      if (user.role === 'owner') {
        navigate('/my-cars');
      } else {
        navigate('/cars');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="sign-in-modal-content">
        <h2 className="sign-in-title">Sign In</h2>
        <p className="sign-in-subtitle">
          Find your next ride faster. Save favorites, track prices, and get alerts before anyone else.
        </p>
        
        {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div className="sign-in-input-group">
            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <input type="email" name="email" placeholder="Email Address" className="sign-in-input" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="sign-in-input-group" style={{ marginTop: '1rem' }}>
            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <input type="password" name="password" placeholder="Password" className="sign-in-input" value={formData.password} onChange={handleChange} required />
          </div>

          <button type="submit" className="sign-in-continue-btn" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? 'SIGNING IN...' : 'SIGN IN'}
          </button>
        </form>

        <p className="sign-in-create-account">
          Don't have an account? <span className="link-style" onClick={onSwitchToSignUp}>Create Account</span>
        </p>

        <p className="sign-in-footer">
          By signing in to Rintigo you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
        </p>
      </div>
    </Modal>
  );
};

export default SignInModal;
