import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Spinner } from '../components/Spinner';
import { Alert } from '../components/Alert';
import * as usersApi from '../api/usersApi';

export function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const loadUsers = () => {
    setLoading(true);
    setError('');
    usersApi
      .getAllUsers()
      .then((res) => setUsers(res.data?.data || res.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load users'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return loadUsers();
    setLoading(true);
    usersApi
      .searchUsers(search.trim())
      .then((res) => setUsers(res.data?.data || res.data || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this user?')) return;
    usersApi
      .deleteUser(id)
      .then(() => loadUsers())
      .catch((err) => setError(err.response?.data?.message || 'Delete failed'));
  };

  if (loading && users.length === 0) return <Layout><div className="page"><Spinner /></div></Layout>;

  return (
    <Layout>
      <div className="page">
        <h1 className="page-title">Manage Users</h1>
        <p className="text-muted">View and manage all registered users.</p>
        {error && <Alert variant="danger" onDismiss={() => setError('')}>{error}</Alert>}
        <form onSubmit={handleSearch} className="search-form">
          <Input
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button type="submit">Search</Button>
        </form>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <Button variant="danger" onClick={() => handleDelete(u.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
