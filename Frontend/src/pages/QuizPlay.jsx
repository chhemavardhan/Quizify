import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import { useToast } from '../context/ToastContext';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge, { difficultyTone } from '../components/Badge';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import { formatClock, getCategoryIcon } from '../utils/helpers';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

// phases: intro -> playing -> (submitting | submitError)
const QuizPlay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [quiz, setQuiz] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [phase, setPhase] = useState('intro');
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null); // option index chosen for the current question
  const [feedback, setFeedback] = useState(null); // { isCorrect, correctIndex, explanation }
  const [checking, setChecking] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Refs keep values that the timer needs without causing re-renders
  const answersRef = useRef([]); // [{ questionId, selected }]
  const deadlineRef = useRef(0);
  const startedAtRef = useRef(0);
  const submittedRef = useRef(false);

  // Load the quiz (without the correct answers)
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const response = await api.get(`/quizzes/${id}`);
        setQuiz(response.data.data);
      } catch (err) {
        setLoadError(getErrorMessage(err, 'Quiz not found'));
      }
    };
    loadQuiz();
  }, [id]);

  // Countdown timer (based on a deadline so it stays accurate even if the tab sleeps)
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const timerId = setInterval(() => {
      const remaining = Math.ceil((deadlineRef.current - Date.now()) / 1000);
      setSecondsLeft(Math.max(0, remaining));
    }, 500);
    return () => clearInterval(timerId);
  }, [phase]);

  // Time is over: submit automatically
  useEffect(() => {
    if (phase === 'playing' && secondsLeft <= 0) {
      showToast('Time is up! Submitting your answers...', 'error');
      finishQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  // Warn before closing the tab in the middle of a quiz
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);

  const startQuiz = () => {
    const totalSeconds = quiz.timeLimit * 60;
    answersRef.current = [];
    submittedRef.current = false;
    startedAtRef.current = Date.now();
    deadlineRef.current = Date.now() + totalSeconds * 1000;
    setSecondsLeft(totalSeconds);
    setCurrent(0);
    setSelected(null);
    setFeedback(null);
    setPhase('playing');
  };

  // User taps an option: save it and ask the server for instant feedback
  const handleSelect = async (optionIndex) => {
    if (selected !== null || checking) return;

    const question = quiz.questions[current];
    setSelected(optionIndex);
    setChecking(true);
    answersRef.current = [
      ...answersRef.current.filter((a) => a.questionId !== question._id),
      { questionId: question._id, selected: optionIndex }
    ];

    try {
      const response = await api.post(`/quizzes/${id}/check`, { questionId: question._id, selected: optionIndex });
      setFeedback(response.data.data);
    } catch (err) {
      // Let the user try again if the check failed
      answersRef.current = answersRef.current.filter((a) => a.questionId !== question._id);
      setSelected(null);
      showToast(getErrorMessage(err), 'error');
    } finally {
      setChecking(false);
    }
  };

  const goNext = () => {
    if (current + 1 >= quiz.questions.length) {
      finishQuiz();
      return;
    }
    setCurrent(current + 1);
    setSelected(null);
    setFeedback(null);
  };

  const finishQuiz = async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setPhase('submitting');

    const timeTaken = Math.round((Date.now() - startedAtRef.current) / 1000);
    try {
      const response = await api.post(`/quizzes/${id}/submit`, { answers: answersRef.current, timeTaken });
      navigate(`/results/${response.data.data.resultId}`, { replace: true });
    } catch (err) {
      submittedRef.current = false;
      setPhase('submitError');
      showToast(getErrorMessage(err), 'error');
    }
  };

  /* ---------- screens ---------- */

  if (loadError) {
    return (
      <EmptyState icon="😕" title="Quiz not available" message={loadError}
        action={<Link to="/quizzes" className="btn btn-primary btn-md">Back to quizzes</Link>} />
    );
  }
  if (!quiz) return <Loader text="Loading quiz..." />;

  if (phase === 'submitting') return <Loader text="Calculating your score..." />;

  if (phase === 'submitError') {
    return (
      <EmptyState icon="⚠️" title="Could not submit your answers"
        message="Your answers are safe. Check your connection and try again."
        action={<Button onClick={finishQuiz}>Submit again</Button>} />
    );
  }

  if (phase === 'intro') {
    return (
      <div className="play-intro">
        <Card className="intro-card">
          <div className="intro-emoji">{getCategoryIcon(quiz.category)}</div>
          <Badge tone={difficultyTone(quiz.difficulty)}>{quiz.difficulty}</Badge>
          <h1>{quiz.title}</h1>
          <p className="muted">{quiz.description}</p>

          <div className="intro-stats">
            <div><Icon name="book" size={20} /><strong>{quiz.questions.length}</strong><span>Questions</span></div>
            <div><Icon name="clock" size={20} /><strong>{quiz.timeLimit} min</strong><span>Time limit</span></div>
            <div><Icon name="star" size={20} /><strong>{quiz.questions.length * 10}</strong><span>Base points</span></div>
          </div>

          <ul className="rules">
            <li>Pick one answer for each question. You get instant feedback.</li>
            <li>The timer runs for the whole quiz and it submits automatically at 00:00.</li>
            <li>Score a perfect 100% to earn 20 bonus points.</li>
          </ul>

          <div className="intro-actions">
            <Link to="/quizzes" className="btn btn-ghost btn-lg">Back</Link>
            <Button size="lg" onClick={startQuiz}>Start Quiz <Icon name="arrowRight" size={18} /></Button>
          </div>
        </Card>
      </div>
    );
  }

  // phase === 'playing'
  const question = quiz.questions[current];
  const isLast = current + 1 === quiz.questions.length;
  const progress = ((current + (feedback ? 1 : 0)) / quiz.questions.length) * 100;
  const lowTime = secondsLeft <= 30;

  const optionClass = (index) => {
    if (!feedback) return selected === index ? 'option selected' : 'option';
    if (index === feedback.correctIndex) return 'option correct';
    if (index === selected) return 'option wrong';
    return 'option dimmed';
  };

  return (
    <div className="play">
      <div className="play-header glass">
        <div>
          <p className="play-title">{quiz.title}</p>
          <p className="play-count">Question {current + 1} of {quiz.questions.length}</p>
        </div>
        <div className={`timer ${lowTime ? 'timer-low' : ''}`}>
          <Icon name="clock" size={18} /> {formatClock(secondsLeft)}
        </div>
      </div>

      <ProgressBar value={progress} label="Quiz progress" />

      <Card className="question-card" key={question._id}>
        <h2>{question.text}</h2>

        <div className="options">
          {question.options.map((option, index) => (
            <button key={index} className={optionClass(index)} onClick={() => handleSelect(index)}
              disabled={selected !== null}>
              <span className="option-letter">{LETTERS[index]}</span>
              <span className="option-text">{option}</span>
              {feedback && index === feedback.correctIndex && <Icon name="check" size={20} className="option-mark" />}
              {feedback && index === selected && !feedback.isCorrect && <Icon name="x" size={20} className="option-mark" />}
            </button>
          ))}
        </div>

        {checking && <p className="muted center-text">Checking your answer...</p>}

        {feedback && (
          <div className={`feedback ${feedback.isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
            <strong>{feedback.isCorrect ? '🎉 Correct! +10 points' : '❌ Not quite right'}</strong>
            {feedback.explanation && <p>{feedback.explanation}</p>}
          </div>
        )}

        <div className="question-actions">
          <Button size="lg" onClick={goNext} disabled={!feedback}>
            {isLast ? 'Finish Quiz' : 'Next Question'} <Icon name="arrowRight" size={18} />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default QuizPlay;
