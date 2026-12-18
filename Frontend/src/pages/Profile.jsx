import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { formatDate, formatDuration } from '../utils/helpers';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user.name);
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await api.get('/results/my');
        setHistory(response.data.data);
      } catch (err) {
        showToast(getErrorMessage(err), 'error');
      } finally {
        setHistoryLoading(false);
      }
    };
    loadHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    const changingPassword = passwords.newPassword || passwords.currentPassword || passwords.confirm;
    if (changingPassword) {
      if (!passwords.currentPassword) newErrors.currentPassword = 'Enter your current password';
      if (passwords.newPassword.length < 6) newErrors.newPassword = 'New password must be at least 6 characters';
      if (passwords.confirm !== passwords.newPassword) newErrors.confirm = 'Passwords do not match';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSaving(true);
    try {
      const payload = { name: name.trim() };
      if (changingPassword) {
        payload.currentPassword = passwords.currentPassword;
        payload.newPassword = passwords.newPassword;
      }
      const response = await api.put('/auth/me', payload);
      updateUser(response.data.data);
      setPasswords({ currentPassword: '', newPassword: '', confirm: '' });
      showToast('Profile updated successfully');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const totalPoints = history.reduce((sum, r) => sum + r.points, 0);

  return (
    <>
      <PageHeader title="My Profile" subtitle="Manage your account and review your quiz history." />

      <div className="grid grid-profile">
        <Card className="profile-card">
          <span className="avatar avatar-xl">{user.name.charAt(0).toUpperCase()}</span>
          <h2>{user.name}</h2>
          <p className="muted">{user.email}</p>
          <Badge tone={user.role === 'admin' ? 'orange' : 'blue'}>{user.role === 'admin' ? 'Administrator' : 'Student'}</Badge>
          <div className="profile-stats">
            <div><strong>{history.length}</strong><span>Quizzes</span></div>
            <div><strong>{totalPoints}</strong><span>Points</span></div>
          </div>
          <p className="muted small">Member since {formatDate(user.createdAt)}</p>
        </Card>

        <Card>
          <h3 className="card-title">Edit Profile</h3>
          <form onSubmit={handleSave} noValidate>
            <Input label="Full name" name="name" icon="user" value={name}
              onChange={(e) => { setName(e.target.value); setErrors({ ...errors, name: '' }); }} error={errors.name} />
            <Input label="Email" name="email" icon="mail" value={user.email} disabled readOnly />

            <h4 className="form-section">Change password (optional)</h4>
            <Input label="Current password" name="currentPassword" type="password" icon="lock"
              value={passwords.currentPassword} onChange={handlePasswordChange} error={errors.currentPassword} autoComplete="current-password" />
            <div className="grid grid-2 tight">
              <Input label="New password" name="newPassword" type="password" icon="lock"
                value={passwords.newPassword} onChange={handlePasswordChange} error={errors.newPassword} autoComplete="new-password" />
              <Input label="Confirm new password" name="confirm" type="password" icon="lock"
                value={passwords.confirm} onChange={handlePasswordChange} error={errors.confirm} autoComplete="new-password" />
            </div>
            <Button type="submit" loading={saving}>Save Changes</Button>
          </form>
        </Card>
      </div>

      <h2 className="section-heading">Quiz History</h2>
      {historyLoading ? (
        <Loader />
      ) : history.length === 0 ? (
        <EmptyState icon="📝" title="No quiz history yet" message="Your finished quizzes will be listed here."
          action={<Link to="/quizzes" className="btn btn-primary btn-md">Take a quiz</Link>} />
      ) : (
        <Card className="table-card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Quiz</th><th>Category</th><th>Score</th><th>Points</th><th>Time</th><th>Date</th><th /></tr>
              </thead>
              <tbody>
                {history.map((r) => (
                  <tr key={r._id}>
                    <td><strong>{r.quizTitle}</strong></td>
                    <td>{r.category}</td>
                    <td><Badge tone={r.percentage >= 60 ? 'green' : 'orange'}>{r.score}/{r.totalQuestions} ({r.percentage}%)</Badge></td>
                    <td>{r.points}</td>
                    <td>{formatDuration(r.timeTaken)}</td>
                    <td>{formatDate(r.createdAt)}</td>
                    <td><Link to={`/results/${r._id}`} className="link">Review</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  );
};

export default Profile;
