import { Link } from 'react-router-dom';
import Card from './Card';
import Badge, { difficultyTone } from './Badge';
import Icon from './Icon';
import { getCategoryIcon } from '../utils/helpers';

// Card shown in the quiz list
const QuizCard = ({ quiz }) => (
  <Card hover className="quiz-card">
    <div className="quiz-card-top">
      <span className="quiz-emoji">{getCategoryIcon(quiz.category)}</span>
      <Badge tone={difficultyTone(quiz.difficulty)}>{quiz.difficulty}</Badge>
    </div>
    <p className="quiz-category">{quiz.category}</p>
    <h3>{quiz.title}</h3>
    <p className="quiz-desc">{quiz.description}</p>
    <div className="quiz-meta">
      <span><Icon name="book" size={16} /> {quiz.questionCount} questions</span>
      <span><Icon name="clock" size={16} /> {quiz.timeLimit} min</span>
    </div>
    <Link to={`/quizzes/${quiz._id}`} className="btn btn-primary btn-md btn-block">
      Start Quiz <Icon name="arrowRight" size={16} />
    </Link>
  </Card>
);

export default QuizCard;
