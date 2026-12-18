import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Logo from '../components/Logo';
import Icon from '../components/Icon';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: 'clock', title: 'Timed Quizzes', text: 'Beat the clock with a live countdown and auto-submit when time is up.' },
  { icon: 'zap', title: 'Instant Feedback', text: 'See the right answer and a short explanation right after every question.' },
  { icon: 'trophy', title: 'Live Leaderboard', text: 'Earn points, climb the ranks and compete with other learners.' },
  { icon: 'chart', title: 'Track Progress', text: 'Your dashboard shows scores, history and strengths by category.' },
  { icon: 'layers', title: 'Many Categories', text: 'Programming, science, maths, history, English and much more.' },
  { icon: 'shield', title: 'Admin Tools', text: 'Teachers can create, edit and publish quizzes in a few clicks.' }
];

const categories = [
  { icon: '💻', name: 'Programming' },
  { icon: '🌐', name: 'Web Development' },
  { icon: '🔬', name: 'Science' },
  { icon: '➕', name: 'Mathematics' },
  { icon: '🌍', name: 'General Knowledge' },
  { icon: '🏛️', name: 'History' },
  { icon: '📖', name: 'English' }
];

const steps = [
  { title: 'Create your account', text: 'Sign up for free in less than a minute.' },
  { title: 'Pick a quiz', text: 'Choose a category and difficulty that you like.' },
  { title: 'Answer and learn', text: 'Get instant feedback and read the explanations.' },
  { title: 'Climb the leaderboard', text: 'Collect points and challenge your friends.' }
];

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="landing">
      <Navbar />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="hero-pill"><Icon name="zap" size={14} /> Learn. Play. Win.</span>
            <h1>
              Making Learning <span className="text-gradient">Interactive</span> Through Quizzes
            </h1>
            <p>
              Quizify turns studying into a game. Take timed quizzes, get instant feedback,
              earn points and watch yourself climb the leaderboard.
            </p>
            <div className="hero-buttons">
              <Link to={user ? '/quizzes' : '/register'} className="btn btn-primary btn-lg">
                {user ? 'Browse Quizzes' : 'Start for Free'} <Icon name="arrowRight" size={18} />
              </Link>
              {!user && <Link to="/login" className="btn btn-secondary btn-lg">I have an account</Link>}
            </div>
            <div className="hero-stats">
              <div><strong>18+</strong><span>Quizzes</span></div>
              <div><strong>7</strong><span>Categories</span></div>
              <div><strong>100%</strong><span>Free</span></div>
            </div>
          </div>

          {/* Decorative preview card */}
          <div className="hero-visual" aria-hidden="true">
            <div className="preview-card glass">
              <div className="preview-top">
                <span className="badge badge-blue">Question 3 / 6</span>
                <span className="preview-timer"><Icon name="clock" size={16} /> 04:12</span>
              </div>
              <h3>Which hook stores state in a React function component?</h3>
              <div className="preview-option">useEffect</div>
              <div className="preview-option correct"><Icon name="check" size={16} /> useState</div>
              <div className="preview-option">useRef</div>
            </div>
            <div className="float-chip chip-one glass"><Icon name="trophy" size={18} /> +10 points</div>
            <div className="float-chip chip-two glass"><Icon name="star" size={18} /> Rank #1</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section">
        <div className="container">
          <h2 className="section-title">Everything you need to learn better</h2>
          <p className="section-subtitle">Simple, fast and made for students and teachers.</p>
          <div className="grid grid-3">
            {features.map((f) => (
              <Card hover key={f.title} className="feature-card">
                <div className="feature-icon"><Icon name={f.icon} size={24} /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="section section-tinted">
        <div className="container">
          <h2 className="section-title">Explore quiz categories</h2>
          <p className="section-subtitle">Pick a topic and test your knowledge.</p>
          <div className="chip-row">
            {categories.map((c) => (
              <div key={c.name} className="category-chip glass">
                <span>{c.icon}</span> {c.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="section">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <p className="section-subtitle">Four easy steps to start learning.</p>
          <div className="grid grid-4">
            {steps.map((s, i) => (
              <Card key={s.title} className="step-card">
                <span className="step-number">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <h2>Ready to test your knowledge?</h2>
            <p>Join Quizify today and make every study session more fun.</p>
            <Link to={user ? '/dashboard' : '/register'} className="btn btn-white btn-lg">
              {user ? 'Open Dashboard' : 'Create Free Account'}
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <Logo />
          <p>Quizify - Making Learning Interactive Through Quizzes</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
