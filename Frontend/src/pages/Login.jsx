import { useState } from 'react';
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Already logged in? Go straight to the dashboard
  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) newErrors.email = 'Enter a valid email address';
    if (!form.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (email, password) => {
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      showToast(`Welcome back, ${result.user.name}!`);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } else {
      showToast(result.message, 'error');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) submit(form.email.trim(), form.password);
  };

  // Fill the form with demo accounts created by the seeder
  const fillDemo = (email, password) => {
    setForm({ email, password });
    setErrors({});
  };

  return (
    <div className="auth-page">
      <Navbar />
      <div className="auth-wrap">
        <div className="auth-card glass">
          <h1>Welcome back</h1>
          <p className="auth-sub">Log in to continue your learning journey.</p>

          <form onSubmit={handleSubmit} noValidate>
            <Input label="Email" name="email" type="email" icon="mail" placeholder="you@example.com"
              value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
            <Input label="Password" name="password" type="password" icon="lock" placeholder="Your password"
              value={form.password} onChange={handleChange} error={errors.password} autoComplete="current-password" />
            <Button type="submit" block size="lg" loading={loading}>Log In</Button>
          </form>

          <div className="demo-box">
            <p>Try a demo account:</p>
            <div className="demo-buttons">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('aarav@quizify.com', 'Demo@123')}>Student</button>
            </div>
          </div>

          <p className="auth-switch">
            New to Quizify? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
