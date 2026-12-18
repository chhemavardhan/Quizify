import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import ConfirmDialog from '../../components/ConfirmDialog';
import Icon from '../../components/Icon';
import { formatDate } from '../../utils/helpers';

const AdminUsers = () => {
  const { user: me } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const changeRole = async (target, role) => {
    try {
      await api.patch(`/admin/users/${target._id}/role`, { role });
      setUsers((list) => list.map((u) => (u._id === target._id ? { ...u, role } : u)));
      showToast(`${target.name} is now ${role === 'admin' ? 'an admin' : 'a student'}`);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/admin/users/${toDelete._id}`);
      setUsers((list) => list.filter((u) => u._id !== toDelete._id));
      showToast('User deleted');
      setToDelete(null);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setDeleting(false);
    }
  };

  const term = search.trim().toLowerCase();
  const filtered = users.filter((u) => u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term));

  return (
    <>
      <PageHeader title="Manage Users" subtitle="View players, change roles or remove accounts." />

      <div className="filters glass">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input type="text" placeholder="Search by name or email..." value={search}
            onChange={(e) => setSearch(e.target.value)} aria-label="Search users" />
        </div>
      </div>

      {loading ? (
        <Loader text="Loading users..." />
      ) : error ? (
        <EmptyState icon="⚠️" title="Could not load users" message={error}
          action={<Button onClick={loadUsers}>Try again</Button>} />
      ) : filtered.length === 0 ? (
        <EmptyState icon="👥" title="No users found" message="Try a different search." />
      ) : (
        <Card className="table-card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Attempts</th><th>Points</th><th>Joined</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((u) => {
                  const isMe = u._id === me._id;
                  return (
                    <tr key={u._id}>
                      <td>
                        <div className="player-cell">
                          <span className="avatar avatar-sm">{u.name.charAt(0).toUpperCase()}</span>
                          {u.name} {isMe && <span className="you-tag">You</span>}
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td><Badge tone={u.role === 'admin' ? 'orange' : 'blue'}>{u.role}</Badge></td>
                      <td>{u.attempts}</td>
                      <td>{u.points}</td>
                      <td>{formatDate(u.createdAt)}</td>
                      <td>
                        {isMe ? (
                          <span className="muted small">-</span>
                        ) : (
                          <div className="row-actions">
                            <select className="input select role-select" value={u.role}
                              onChange={(e) => changeRole(u, e.target.value)} aria-label={`Role of ${u.name}`}>
                              <option value="user">Student</option>
                              <option value="admin">Admin</option>
                            </select>
                            <button className="icon-btn danger" onClick={() => setToDelete(u)} aria-label={`Delete ${u.name}`}>
                              <Icon name="trash" size={18} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete user?"
        message={`${toDelete?.name} and all their quiz results will be permanently deleted.`}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
};

export default AdminUsers;
