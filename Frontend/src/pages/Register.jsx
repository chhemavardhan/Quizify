import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Register = () => {
  const { user, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (form.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) newErrors.email = 'Enter a valid email address';
    if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (form.confirm !== form.password) newErrors.confirm = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const result = await register(form.name.trim(), form.email.trim(), form.password);
    setLoading(false);

    if (result.success) {
      showToast('Account created. Welcome to Quizify!');
      navigate('/dashboard', { replace: true });
    } else {
      showToast(result.message, 'error');
    }
  };

  return (
    <div className="auth-page">
      <Navbar />
      <div className="auth-wrap">
        <div className="auth-card glass">
          <h1>Create your account</h1>
          <p className="auth-sub">Join Quizify and start learning with fun quizzes.</p>

          <form onSubmit={handleSubmit} noValidate>
            <Input label="Full name" name="name" icon="user" placeholder="Your name"
              value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
            <Input label="Email" name="email" type="email" icon="mail" placeholder="you@example.com"
              value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
            <Input label="Password" name="password" type="password" icon="lock" placeholder="At least 6 characters"
              value={form.password} onChange={handleChange} error={errors.password} autoComplete="new-password" />
            <Input label="Confirm password" name="confirm" type="password" icon="lock" placeholder="Repeat your password"
              value={form.confirm} onChange={handleChange} error={errors.confirm} autoComplete="new-password" />
            <Button type="submit" block size="lg" loading={loading}>Create Account</Button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
