import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';
import Icon from '../components/Icon';
import { formatDuration, getScoreMessage, getCategoryIcon } from '../utils/helpers';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

const Result = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadResult = async () => {
      try {
        const response = await api.get(`/results/${id}`);
        setResult(response.data.data);
      } catch (err) {
        setError(getErrorMessage(err, 'Result not found'));
      }
    };
    loadResult();
  }, [id]);

  if (error) {
    return (
      <EmptyState icon="😕" title="Result not available" message={error}
        action={<Link to="/dashboard" className="btn btn-primary btn-md">Go to Dashboard</Link>} />
    );
  }
  if (!result) return <Loader text="Loading result..." />;

  const wrongCount = result.totalQuestions - result.score;

  return (
    <div className="result-page">
      <Card className="result-hero">
        <div className="score-ring" style={{ '--percent': `${result.percentage}` }}>
          <div className="score-ring-inner">
            <strong>{result.percentage}%</strong>
            <span>{result.score}/{result.totalQuestions}</span>
          </div>
        </div>

        <div className="result-info">
          <p className="quiz-category">{getCategoryIcon(result.category)} {result.category}</p>
          <h1>{result.quizTitle}</h1>
          <p className="result-message">{getScoreMessage(result.percentage)}</p>

          <div className="result-stats">
            <div><Icon name="check" size={18} /><strong>{result.score}</strong><span>Correct</span></div>
            <div><Icon name="x" size={18} /><strong>{wrongCount}</strong><span>Wrong</span></div>
            <div><Icon name="star" size={18} /><strong>{result.points}</strong><span>Points</span></div>
            <div><Icon name="clock" size={18} /><strong>{formatDuration(result.timeTaken)}</strong><span>Time</span></div>
          </div>

          <div className="result-actions">
            <Link to={`/quizzes/${result.quiz}`} className="btn btn-primary btn-md"><Icon name="refresh" size={16} /> Retake Quiz</Link>
            <Link to="/leaderboard" className="btn btn-secondary btn-md"><Icon name="trophy" size={16} /> Leaderboard</Link>
            <Link to="/quizzes" className="btn btn-ghost btn-md">More Quizzes</Link>
          </div>
        </div>
      </Card>

      <h2 className="section-heading">Answer Review</h2>
      <div className="review-list">
        {result.review.map((item, index) => (
          <Card key={index} className="review-item">
            <div className="review-head">
              <span className="review-number">Q{index + 1}</span>
              <Badge tone={item.isCorrect ? 'green' : item.selected === -1 ? 'gray' : 'red'}>
                {item.isCorrect ? 'Correct' : item.selected === -1 ? 'Skipped' : 'Wrong'}
              </Badge>
            </div>
            <h3>{item.question}</h3>
            <ul className="review-options">
              {item.options.map((option, optionIndex) => {
                let status = '';
                if (optionIndex === item.correctIndex) status = 'is-correct';
                else if (optionIndex === item.selected) status = 'is-wrong';
                return (
                  <li key={optionIndex} className={status}>
                    <span className="option-letter">{LETTERS[optionIndex]}</span>
                    <span>{option}</span>
                    {optionIndex === item.correctIndex && <em>Correct answer</em>}
                    {optionIndex === item.selected && optionIndex !== item.correctIndex && <em>Your answer</em>}
                  </li>
                );
              })}
            </ul>
            {item.explanation && <p className="review-explain">💡 {item.explanation}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Result;
