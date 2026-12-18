import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../services/api';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import ProgressBar from '../../components/ProgressBar';
import { formatDate } from '../../utils/helpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) return <Loader text="Loading admin dashboard..." />;
  if (error) {
    return (
      <EmptyState icon="⚠️" title="Could not load statistics" message={error}
        action={<Button onClick={loadStats}>Try again</Button>} />
    );
  }

  const maxCategory = Math.max(1, ...stats.quizzesByCategory.map((c) => c.count));
  const maxAttempts = Math.max(1, ...stats.popularQuizzes.map((q) => q.attempts));

  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        subtitle="Overview of users, quizzes and activity on Quizify."
        actions={<Link to="/admin/quizzes/new" className="btn btn-primary btn-md">+ New Quiz</Link>}
      />

      <div className="grid grid-4">
        <StatCard icon="users" label="Total Users" value={stats.totalUsers} />
        <StatCard icon="layers" label="Total Quizzes" value={stats.totalQuizzes} />
        <StatCard icon="zap" label="Quiz Attempts" value={stats.totalAttempts} />
        <StatCard icon="trending" label="Average Score" value={`${stats.avgPercentage}%`} />
      </div>

      <div className="grid grid-2 section-gap">
        <Card>
          <h3 className="card-title">Quizzes by Category</h3>
          {stats.quizzesByCategory.length === 0 ? (
            <p className="muted">No quizzes yet.</p>
          ) : (
            <div className="progress-list">
              {stats.quizzesByCategory.map((c) => (
                <div key={c.category}>
                  <div className="progress-row"><span>{c.category}</span><strong>{c.count}</strong></div>
                  <ProgressBar value={(c.count / maxCategory) * 100} label={c.category} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="card-title">Most Popular Quizzes</h3>
          {stats.popularQuizzes.length === 0 ? (
            <p className="muted">No attempts yet.</p>
          ) : (
            <div className="progress-list">
              {stats.popularQuizzes.map((q) => (
                <div key={q.quizId}>
                  <div className="progress-row"><span>{q.title}</span><strong>{q.attempts}</strong></div>
                  <ProgressBar value={(q.attempts / maxAttempts) * 100} tone="cyan" label={q.title} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <h2 className="section-heading">Recent Attempts</h2>
      {stats.recent.length === 0 ? (
        <EmptyState icon="📝" title="No attempts yet" message="Quiz attempts will show up here." />
      ) : (
        <Card className="table-card">
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Player</th><th>Quiz</th><th>Score</th><th>Points</th><th>Date</th></tr></thead>
              <tbody>
                {stats.recent.map((r) => (
                  <tr key={r._id}>
                    <td>{r.user?.name || 'Deleted user'}</td>
                    <td>{r.quizTitle}</td>
                    <td><Badge tone={r.percentage >= 60 ? 'green' : 'orange'}>{r.score}/{r.totalQuestions}</Badge></td>
                    <td>{r.points}</td>
                    <td>{formatDate(r.createdAt)}</td>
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

export default AdminDashboard;
