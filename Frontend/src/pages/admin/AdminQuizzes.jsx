import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import Badge, { difficultyTone } from '../../components/Badge';
import ConfirmDialog from '../../components/ConfirmDialog';
import Icon from '../../components/Icon';

const AdminQuizzes = () => {
  const { showToast } = useToast();
  const [quizzes, setQuizzes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadQuizzes = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/admin/quizzes');
      setQuizzes(response.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const togglePublish = async (quiz) => {
    try {
      const response = await api.patch(`/admin/quizzes/${quiz._id}/publish`);
      setQuizzes((list) => list.map((q) => (q._id === quiz._id ? { ...q, isPublished: response.data.data.isPublished } : q)));
      showToast(response.data.message);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/admin/quizzes/${toDelete._id}`);
      setQuizzes((list) => list.filter((q) => q._id !== toDelete._id));
      showToast('Quiz deleted');
      setToDelete(null);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = quizzes.filter((q) => q.title.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <>
      <PageHeader
        title="Manage Quizzes"
        subtitle="Create, edit, hide or delete quizzes."
        actions={<Link to="/admin/quizzes/new" className="btn btn-primary btn-md"><Icon name="plus" size={16} /> New Quiz</Link>}
      />

      <div className="filters glass">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input type="text" placeholder="Search by title..." value={search}
            onChange={(e) => setSearch(e.target.value)} aria-label="Search quizzes" />
        </div>
      </div>

      {loading ? (
        <Loader text="Loading quizzes..." />
      ) : error ? (
        <EmptyState icon="⚠️" title="Could not load quizzes" message={error}
          action={<Button onClick={loadQuizzes}>Try again</Button>} />
      ) : filtered.length === 0 ? (
        <EmptyState icon="🧩" title="No quizzes found" message="Create your first quiz to get started."
          action={<Link to="/admin/quizzes/new" className="btn btn-primary btn-md">Create Quiz</Link>} />
      ) : (
        <Card className="table-card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Title</th><th>Category</th><th>Level</th><th>Questions</th><th>Time</th><th>Attempts</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((quiz) => (
                  <tr key={quiz._id}>
                    <td><strong>{quiz.title}</strong></td>
                    <td>{quiz.category}</td>
                    <td><Badge tone={difficultyTone(quiz.difficulty)}>{quiz.difficulty}</Badge></td>
                    <td>{quiz.questionCount}</td>
                    <td>{quiz.timeLimit} min</td>
                    <td>{quiz.attempts}</td>
                    <td>
                      <button className="status-toggle" onClick={() => togglePublish(quiz)} title="Click to change">
                        <Badge tone={quiz.isPublished ? 'green' : 'gray'}>{quiz.isPublished ? 'Published' : 'Hidden'}</Badge>
                      </button>
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link to={`/admin/quizzes/${quiz._id}/edit`} className="icon-btn" aria-label={`Edit ${quiz.title}`}><Icon name="edit" size={18} /></Link>
                        <button className="icon-btn danger" onClick={() => setToDelete(quiz)} aria-label={`Delete ${quiz.title}`}><Icon name="trash" size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete quiz?"
        message={`"${toDelete?.title}" and all its results will be permanently deleted.`}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
};

export default AdminQuizzes;
