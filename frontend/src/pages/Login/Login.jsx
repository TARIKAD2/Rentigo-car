import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { validateEmail, validatePassword } from '../../utils/validators';
import Input from '../../components/ui/Input/Input';
import Button from '../../components/ui/Button/Button';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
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
    e.email = validateEmail(formData.email);
    e.password = validatePassword(formData.password);
    setErrors(e);
    return !e.email && !e.password;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await login(formData.email, formData.password);
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.role === 'owner') {
        navigate('/owner/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setServerError(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Bon retour parmi nous</h1>
          <p>Connectez-vous pour continuer sur Rintigo</p>
        </div>
        {serverError && <div className="auth-error">{serverError}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <Input label="Email" type="email" name="email" placeholder="votre@email.com" value={formData.email} onChange={handleChange} error={errors.email} />
          <Input label="Mot de passe" type="password" name="password" placeholder="Saisissez votre mot de passe" value={formData.password} onChange={handleChange} error={errors.password} />
          <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>Se connecter</Button>
        </form>
        <p className="auth-footer">Vous n'avez pas de compte ? <Link to="/register">En créer un</Link></p>
      </div>
    </div>
  );
}

export default Login;
