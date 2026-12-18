import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import QuizCard from '../components/QuizCard';
import ProgressBar from '../components/ProgressBar';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { formatDate } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [categories, setCategories] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, catRes, quizRes] = await Promise.all([
        api.get('/results/stats'),
        api.get('/quizzes/categories'),
        api.get('/quizzes')
      ]);
      setStats(statsRes.data.data);
      setCategories(catRes.data.data);
      setQuizzes(quizRes.data.data.slice(0, 3));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <Loader text="Loading your dashboard..." />;
  if (error) {
    return (
      <EmptyState icon="⚠️" title="Could not load dashboard" message={error}
        action={<Button onClick={loadData}>Try again</Button>} />
    );
  }

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(' ')[0]}! 👋`}
        subtitle="Here is a quick look at your learning progress."
        actions={<Link to="/quizzes" className="btn btn-primary btn-md">Start a Quiz</Link>}
      />

      <div className="grid grid-4">
        <StatCard icon="book" label="Quizzes Taken" value={stats.quizzesTaken} />
        <StatCard icon="star" label="Total Points" value={stats.totalPoints} />
        <StatCard icon="trending" label="Average Score" value={`${stats.avgScore}%`} hint={`Best: ${stats.bestScore}%`} />
        <StatCard icon="trophy" label="Your Rank" value={stats.rank ? `#${stats.rank}` : '-'}
          hint={stats.rank ? `of ${stats.totalPlayers} players` : 'Play a quiz to get ranked'} />
      </div>

      <div className="grid grid-2 section-gap">
        <Card>
          <h3 className="card-title">Performance by Category</h3>
          {stats.categoryStats.length === 0 ? (
            <p className="muted">Take your first quiz to see your progress here.</p>
          ) : (
            <div className="progress-list">
              {stats.categoryStats.map((c) => (
                <div key={c.category}>
                  <div className="progress-row">
                    <span>{c.category}</span>
                    <strong>{c.average}%</strong>
                  </div>
                  <ProgressBar value={c.average} label={`${c.category} average`} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="card-title">Recent Activity</h3>
          {stats.recent.length === 0 ? (
            <p className="muted">No quizzes taken yet. Pick one and start learning!</p>
          ) : (
            <ul className="activity-list">
              {stats.recent.map((r) => (
                <li key={r._id}>
                  <Link to={`/results/${r._id}`}>
                    <div>
                      <strong>{r.quizTitle}</strong>
                      <span>{formatDate(r.createdAt)}</span>
                    </div>
                    <Badge tone={r.percentage >= 60 ? 'green' : 'orange'}>{r.score}/{r.totalQuestions}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <h2 className="section-heading">Browse Categories</h2>
      <div className="grid grid-4">
        {categories.map((c) => (
          <Link key={c.name} to={`/quizzes?category=${encodeURIComponent(c.name)}`} className="category-card glass">
            <span className="category-emoji">{c.icon}</span>
            <h4>{c.name}</h4>
            <p>{c.quizCount} {c.quizCount === 1 ? 'quiz' : 'quizzes'}</p>
          </Link>
        ))}
      </div>

      <h2 className="section-heading">Latest Quizzes</h2>
      {quizzes.length === 0 ? (
        <EmptyState icon="🧩" title="No quizzes yet" message="Quizzes added by the admin will appear here." />
      ) : (
        <div className="grid grid-3">
          {quizzes.map((quiz) => <QuizCard key={quiz._id} quiz={quiz} />)}
        </div>
      )}
    </>
  );
};

export default Dashboard;
