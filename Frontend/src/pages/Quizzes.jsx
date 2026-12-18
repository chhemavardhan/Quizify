import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import PageHeader from '../components/PageHeader';
import QuizCard from '../components/QuizCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import Icon from '../components/Icon';

const Quizzes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';

  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [quizRes, catRes] = await Promise.all([api.get('/quizzes'), api.get('/quizzes/categories')]);
      setQuizzes(quizRes.data.data);
      setCategories(catRes.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const chooseCategory = (name) => {
    if (name === 'All') setSearchParams({});
    else setSearchParams({ category: name });
  };

  // Filter on the browser side so it reacts instantly while typing
  const filtered = useMemo(
    () =>
      quizzes.filter((quiz) => {
        const matchesCategory = category === 'All' || quiz.category === category;
        const matchesDifficulty = difficulty === 'all' || quiz.difficulty === difficulty;
        const matchesSearch = quiz.title.toLowerCase().includes(search.trim().toLowerCase());
        return matchesCategory && matchesDifficulty && matchesSearch;
      }),
    [quizzes, category, difficulty, search]
  );

  const clearFilters = () => {
    setSearch('');
    setDifficulty('all');
    setSearchParams({});
  };

  if (loading) return <Loader text="Loading quizzes..." />;
  if (error) {
    return (
      <EmptyState icon="⚠️" title="Could not load quizzes" message={error}
        action={<Button onClick={loadData}>Try again</Button>} />
    );
  }

  return (
    <>
      <PageHeader title="Quizzes" subtitle="Choose a quiz and test your knowledge." />

      <div className="filters glass">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input type="text" placeholder="Search quizzes..." value={search}
            onChange={(e) => setSearch(e.target.value)} aria-label="Search quizzes" />
        </div>
        <select className="input select filter-select" value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)} aria-label="Filter by difficulty">
          <option value="all">All difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="chip-scroll">
        <button className={`chip ${category === 'All' ? 'active' : ''}`} onClick={() => chooseCategory('All')}>All</button>
        {categories.map((c) => (
          <button key={c.name} className={`chip ${category === c.name ? 'active' : ''}`} onClick={() => chooseCategory(c.name)}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="🔍" title="No quizzes found" message="Try a different search or filter."
          action={<Button variant="secondary" onClick={clearFilters}>Clear filters</Button>} />
      ) : (
        <div className="grid grid-3">
          {filtered.map((quiz) => <QuizCard key={quiz._id} quiz={quiz} />)}
        </div>
      )}
    </>
  );
};

export default Quizzes;
