import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';

const MEDALS = ['🥇', '🥈', '🥉'];

const Leaderboard = () => {
  const { user } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [quizId, setQuizId] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the quiz list for the filter once
  useEffect(() => {
    api.get('/quizzes').then((res) => setQuizzes(res.data.data)).catch(() => setQuizzes([]));
  }, []);

  const loadLeaderboard = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/leaderboard', { params: quizId ? { quiz: quizId, limit: 50 } : { limit: 50 } });
      setRows(response.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizId]);

  const topThree = rows.slice(0, 3);

  return (
    <>
      <PageHeader title="Leaderboard" subtitle="See how you compare with other learners." />

      <div className="filters glass">
        <label htmlFor="lb-quiz" className="filter-label">Show ranking for</label>
        <select id="lb-quiz" className="input select filter-select" value={quizId} onChange={(e) => setQuizId(e.target.value)}>
          <option value="">All quizzes (total points)</option>
          {quizzes.map((q) => <option key={q._id} value={q._id}>{q.title}</option>)}
        </select>
      </div>

      {loading ? (
        <Loader text="Loading rankings..." />
      ) : error ? (
        <EmptyState icon="⚠️" title="Could not load leaderboard" message={error}
          action={<Button onClick={loadLeaderboard}>Try again</Button>} />
      ) : rows.length === 0 ? (
        <EmptyState icon="🏆" title="No rankings yet" message="Be the first to take a quiz and claim the top spot!" />
      ) : (
        <>
          <div className="podium">
            {topThree.map((row) => (
              <Card key={row.userId} hover className={`podium-card podium-${row.rank} ${row.userId === user._id ? 'is-me' : ''}`}>
                <span className="podium-medal">{MEDALS[row.rank - 1]}</span>
                <span className="avatar avatar-lg">{row.name.charAt(0).toUpperCase()}</span>
                <h3>{row.name}</h3>
                <p className="podium-points">{row.totalPoints} pts</p>
              </Card>
            ))}
          </div>

          <Card className="table-card">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Player</th>
                    <th>{quizId ? 'Best Points' : 'Total Points'}</th>
                    <th>Avg Score</th>
                    <th>Attempts</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.userId} className={row.userId === user._id ? 'row-me' : ''}>
                      <td><span className="rank-badge">{MEDALS[row.rank - 1] || row.rank}</span></td>
                      <td>
                        <div className="player-cell">
                          <span className="avatar avatar-sm">{row.name.charAt(0).toUpperCase()}</span>
                          {row.name} {row.userId === user._id && <span className="you-tag">You</span>}
                        </div>
                      </td>
                      <td><strong>{row.totalPoints}</strong></td>
                      <td>{row.avgPercentage}%</td>
                      <td>{row.quizzesTaken}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </>
  );
};

export default Leaderboard;
