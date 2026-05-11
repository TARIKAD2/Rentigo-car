import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { validateEmail, validatePassword, validateRequired, validatePasswordMatch, validatePhone } from '../../utils/validators';
import Input from '../../components/ui/Input/Input';
import Button from '../../components/ui/Button/Button';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'user' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setServerError('');
  };

  const validate = () => {
    const e = {};
    e.name = validateRequired(formData.name, 'Name');
    e.email = validateEmail(formData.email);
    e.password = validatePassword(formData.password);
    e.confirmPassword = validatePasswordMatch(formData.password, formData.confirmPassword);
    setErrors(e);
    return !Object.values(e).some(Boolean);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await register(formData.name, formData.email, formData.password, formData.role);
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.role === 'owner') {
        navigate('/owner/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setServerError(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Créer un compte</h1>
          <p>Rejoignez Rintigo et commencez à louer</p>
        </div>
        {serverError && <div className="auth-error">{serverError}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <Input label="Nom complet" name="name" placeholder="Ex: Jean Dupont" value={formData.name} onChange={handleChange} error={errors.name} />
          <Input label="Email" type="email" name="email" placeholder="votre@email.com" value={formData.email} onChange={handleChange} error={errors.email} />
          <Input label="Mot de passe" type="password" name="password" placeholder="Min. 6 caractères" value={formData.password} onChange={handleChange} error={errors.password} />
          <Input label="Confirmer le mot de passe" type="password" name="confirmPassword" placeholder="Saisir à nouveau le mot de passe" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
          
          <div className="role-selector" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="role" 
                value="user" 
                checked={formData.role === 'user'} 
                onChange={handleChange} 
              />
              Je veux louer une voiture
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="role" 
                value="owner" 
                checked={formData.role === 'owner'} 
                onChange={handleChange} 
              />
              Je veux lister ma voiture
            </label>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>Créer un compte</Button>
        </form>
        <p className="auth-footer">Vous avez déjà un compte ? <Link to="/login">Se connecter</Link></p>
      </div>
    </div>
  );
}

export default Register;
