import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import Select from '../../components/Select';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Icon from '../../components/Icon';

const CATEGORY_OPTIONS = ['Programming', 'Web Development', 'Science', 'Mathematics', 'General Knowledge', 'History', 'English'];
const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' }
];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

// A blank question with 4 empty options
const emptyQuestion = () => ({ text: '', options: ['', '', '', ''], correctIndex: 0, explanation: '' });

// Used for both "create" (/admin/quizzes/new) and "edit" (/admin/quizzes/:id/edit)
const AdminQuizForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: CATEGORY_OPTIONS[0],
    difficulty: 'easy',
    timeLimit: 5,
    isPublished: true
  });
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  // When editing, load the existing quiz
  useEffect(() => {
    if (!isEdit) return;
    const loadQuiz = async () => {
      try {
        const response = await api.get(`/admin/quizzes/${id}`);
        const quiz = response.data.data;
        setForm({
          title: quiz.title,
          description: quiz.description || '',
          category: quiz.category,
          difficulty: quiz.difficulty,
          timeLimit: quiz.timeLimit,
          isPublished: quiz.isPublished
        });
        setQuestions(quiz.questions.map((q) => ({
          _id: q._id,
          text: q.text,
          options: [...q.options],
          correctIndex: q.correctIndex,
          explanation: q.explanation || ''
        })));
      } catch (err) {
        setLoadError(getErrorMessage(err, 'Quiz not found'));
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  /* ----- question helpers (always create new arrays, never change state directly) ----- */
  const updateQuestion = (index, changes) =>
    setQuestions((list) => list.map((q, i) => (i === index ? { ...q, ...changes } : q)));

  const updateOption = (qIndex, oIndex, value) =>
    setQuestions((list) =>
      list.map((q, i) => (i === qIndex ? { ...q, options: q.options.map((o, j) => (j === oIndex ? value : o)) } : q))
    );

  const addOption = (qIndex) =>
    setQuestions((list) =>
      list.map((q, i) => (i === qIndex && q.options.length < 6 ? { ...q, options: [...q.options, ''] } : q))
    );

  const removeOption = (qIndex, oIndex) =>
    setQuestions((list) =>
      list.map((q, i) => {
        if (i !== qIndex || q.options.length <= 2) return q;
        const options = q.options.filter((_, j) => j !== oIndex);
        let correctIndex = q.correctIndex;
        if (oIndex === correctIndex) correctIndex = 0;
        else if (oIndex < correctIndex) correctIndex -= 1;
        return { ...q, options, correctIndex };
      })
    );

  const addQuestion = () => setQuestions((list) => [...list, emptyQuestion()]);
  const removeQuestion = (index) => setQuestions((list) => (list.length > 1 ? list.filter((_, i) => i !== index) : list));

  /* ----- validation and saving ----- */
  const validate = () => {
    const newErrors = {};
    if (form.title.trim().length < 3) newErrors.title = 'Title must be at least 3 characters';
    const minutes = Number(form.timeLimit);
    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 180) newErrors.timeLimit = 'Enter 1 to 180 minutes';

    questions.forEach((q, i) => {
      if (!q.text.trim()) newErrors[`q${i}`] = `Question ${i + 1}: enter the question text`;
      else if (q.options.some((o) => !o.trim())) newErrors[`q${i}`] = `Question ${i + 1}: fill in every option`;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the highlighted problems', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form, timeLimit: Number(form.timeLimit), questions };
      if (isEdit) await api.put(`/admin/quizzes/${id}`, payload);
      else await api.post('/admin/quizzes', payload);

      showToast(isEdit ? 'Quiz updated' : 'Quiz created');
      navigate('/admin/quizzes');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader text="Loading quiz..." />;
  if (loadError) {
    return (
      <EmptyState icon="😕" title="Quiz not found" message={loadError}
        action={<Link to="/admin/quizzes" className="btn btn-primary btn-md">Back to quizzes</Link>} />
    );
  }

  return (
    <>
      <PageHeader
        title={isEdit ? 'Edit Quiz' : 'Create New Quiz'}
        subtitle="Fill in the quiz details and add your questions."
        actions={<Link to="/admin/quizzes" className="btn btn-ghost btn-md"><Icon name="arrowLeft" size={16} /> Back</Link>}
      />

      <form onSubmit={handleSubmit} noValidate>
        <Card className="form-card">
          <h3 className="card-title">Quiz Details</h3>
          <Input label="Title" name="title" value={form.title} onChange={handleChange} error={errors.title} placeholder="e.g. JavaScript Basics" />
          <Textarea label="Description" name="description" value={form.description} onChange={handleChange} placeholder="A short description of this quiz" />
          <div className="grid grid-3 tight">
            <Select label="Category" name="category" value={form.category} onChange={handleChange} options={CATEGORY_OPTIONS} />
            <Select label="Difficulty" name="difficulty" value={form.difficulty} onChange={handleChange} options={DIFFICULTY_OPTIONS} />
            <Input label="Time limit (minutes)" name="timeLimit" type="number" min="1" max="180" value={form.timeLimit} onChange={handleChange} error={errors.timeLimit} />
          </div>
          <label className="checkbox">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            <span>Published (visible to students)</span>
          </label>
        </Card>

        <h2 className="section-heading">Questions ({questions.length})</h2>

        {questions.map((q, qIndex) => (
          <Card key={q._id || qIndex} className="form-card question-editor">
            <div className="question-editor-head">
              <h3>Question {qIndex + 1}</h3>
              <button type="button" className="icon-btn danger" onClick={() => removeQuestion(qIndex)}
                disabled={questions.length === 1} aria-label={`Remove question ${qIndex + 1}`}>
                <Icon name="trash" size={18} />
              </button>
            </div>

            <Textarea label="Question text" name={`text-${qIndex}`} rows={2} value={q.text}
              onChange={(e) => { updateQuestion(qIndex, { text: e.target.value }); setErrors({ ...errors, [`q${qIndex}`]: '' }); }}
              placeholder="Type the question here" />

            <p className="form-label">Options (select the correct answer)</p>
            {q.options.map((option, oIndex) => (
              <div className="option-editor" key={oIndex}>
                <input type="radio" name={`correct-${qIndex}`} checked={q.correctIndex === oIndex}
                  onChange={() => updateQuestion(qIndex, { correctIndex: oIndex })} aria-label={`Mark option ${LETTERS[oIndex]} as correct`} />
                <span className="option-letter">{LETTERS[oIndex]}</span>
                <input type="text" className="input" value={option} placeholder={`Option ${LETTERS[oIndex]}`}
                  onChange={(e) => { updateOption(qIndex, oIndex, e.target.value); setErrors({ ...errors, [`q${qIndex}`]: '' }); }} />
                <button type="button" className="icon-btn" onClick={() => removeOption(qIndex, oIndex)}
                  disabled={q.options.length <= 2} aria-label={`Remove option ${LETTERS[oIndex]}`}>
                  <Icon name="x" size={16} />
                </button>
              </div>
            ))}
            {q.options.length < 6 && (
              <Button type="button" variant="ghost" size="sm" onClick={() => addOption(qIndex)}>
                <Icon name="plus" size={14} /> Add option
              </Button>
            )}

            <Textarea label="Explanation (shown after answering)" name={`explanation-${qIndex}`} rows={2}
              value={q.explanation} onChange={(e) => updateQuestion(qIndex, { explanation: e.target.value })}
              placeholder="Why is this the correct answer? (optional)" />

            {errors[`q${qIndex}`] && <p className="field-error">{errors[`q${qIndex}`]}</p>}
          </Card>
        ))}

        <div className="form-footer">
          <Button type="button" variant="secondary" onClick={addQuestion}><Icon name="plus" size={16} /> Add Question</Button>
          <div className="form-footer-right">
            <Link to="/admin/quizzes" className="btn btn-ghost btn-md">Cancel</Link>
            <Button type="submit" size="lg" loading={saving}>{isEdit ? 'Save Changes' : 'Create Quiz'}</Button>
          </div>
        </div>
      </form>
    </>
  );
};

export default AdminQuizForm;
