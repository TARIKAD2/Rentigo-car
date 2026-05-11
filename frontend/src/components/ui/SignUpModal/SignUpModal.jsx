import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import Modal from '../Modal/Modal';
import './SignUpModal.css';

const SignUpModal = ({ isOpen, onClose, onSwitchToSignIn }) => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsChecked, setTermsChecked] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const isValidLength = formData.password.length >= 8;
  const hasNumber = /\d/.test(formData.password);
  const hasUpperAndLower = /[a-z]/.test(formData.password) && /[A-Z]/.test(formData.password);

  const isFormValid = formData.name && formData.email && isValidLength && hasNumber && hasUpperAndLower && formData.password === formData.confirmPassword && termsChecked;

  const CheckIcon = ({ isValid }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={isValid ? "#4CAF50" : "#b0b0b0"} style={{ transition: 'fill 0.2s' }}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
      } else if (!termsChecked) {
        setError('You must agree to the Terms of Service');
      } else {
        setError('Please fill all fields correctly');
      }
      return;
    }

    setLoading(true);
    try {
      const user = await register(formData.name, formData.email, formData.password, formData.role);
      onClose();
      if (user.role === 'owner') {
        navigate('/my-cars');
      } else {
        navigate('/cars');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="sign-up-modal-content">
        <h2 className="sign-up-title">Create Account</h2>
        <p className="sign-up-subtitle">
          Create your account to compare deals, save searches, and get instant updates on cars you love.
        </p>

        {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div className="sign-up-input-group">
            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <input type="text" name="name" placeholder="Full Name" className="sign-up-input" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="sign-up-input-group">
            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <input type="email" name="email" placeholder="Email Address" className="sign-up-input" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="sign-up-input-group">
            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <input 
              type={showPassword ? "text" : "password"} 
              name="password"
              placeholder="Password" 
              className="sign-up-input" 
              value={formData.password}
              onChange={handleChange}
              required
            />
            <svg 
              className="input-icon-right" 
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: 'pointer' }}
            >
              {showPassword ? (
                <>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </>
              ) : (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </>
              )}
            </svg>
          </div>

          <ul className="password-hints">
            <li>
              <CheckIcon isValid={isValidLength} />
              <span style={{ color: isValidLength ? '#1a1a1a' : '#888888', transition: 'color 0.2s' }}>At least 8 characters long.</span>
            </li>
            <li>
              <CheckIcon isValid={hasNumber} />
              <span style={{ color: hasNumber ? '#1a1a1a' : '#888888', transition: 'color 0.2s' }}>At least 1 number.</span>
            </li>
            <li>
              <CheckIcon isValid={hasUpperAndLower} />
              <span style={{ color: hasUpperAndLower ? '#1a1a1a' : '#888888', transition: 'color 0.2s' }}>Both upper and lower case letter.</span>
            </li>
          </ul>

          <div className="sign-up-input-group">
            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <input 
              type={showConfirmPassword ? "text" : "password"} 
              name="confirmPassword"
              placeholder="Confirm Password" 
              className="sign-up-input" 
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <svg 
              className="input-icon-right" 
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{ cursor: 'pointer' }}
            >
              {showConfirmPassword ? (
                <>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </>
              ) : (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </>
              )}
            </svg>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', marginTop: '1rem', paddingLeft: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="role" value="user" checked={formData.role === 'user'} onChange={handleChange} />
              I want to rent
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="role" value="owner" checked={formData.role === 'owner'} onChange={handleChange} />
              I want to host
            </label>
          </div>

          <div className="terms-checkbox-group">
            <label className="custom-checkbox">
              <input type="checkbox" checked={termsChecked} onChange={(e) => setTermsChecked(e.target.checked)} />
              <span className="checkmark">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>
              <span className="terms-text">I agree to the <a href="/terms">Terms of Service</a></span>
            </label>
          </div>

          <button type="submit" className="sign-up-continue-btn" disabled={!isFormValid || loading} style={{ opacity: (!isFormValid || loading) ? 0.5 : 1, cursor: (!isFormValid || loading) ? 'not-allowed' : 'pointer' }}>
            {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <p className="sign-up-switch">
          Already have an account? <span className="link-style" onClick={onSwitchToSignIn}>Sign In</span>
        </p>

        <p className="sign-up-footer">
          By signing in to Rintigo you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
        </p>
      </div>
    </Modal>
  );
};

export default SignUpModal;
