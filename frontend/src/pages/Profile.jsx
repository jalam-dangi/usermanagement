import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Spinner } from '../components/Spinner';
import { Alert } from '../components/Alert';
import * as usersApi from '../api/usersApi';

export function Profile() {
  const { user: contextUser } = useAuth();
  const [user, setUser] = useState(contextUser);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!contextUser) {
      setUser(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    const load = async () => {
      try {
        const res = await usersApi.getCurrentUser();
        const u = res.data;
        if (!cancelled && u) setUser(u);
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [contextUser?.id]);

  if (loading) return <Layout><div className="page page-center"><Spinner /></div></Layout>;
  if (error) return <Layout><div className="page"><Alert variant="danger" onDismiss={() => setError('')}>{error}</Alert></div></Layout>;
  if (!user) return <Layout><div className="page"><p className="text-muted">Not logged in.</p></div></Layout>;

  return (
    <Layout>
      <div className="page">
        <h1 className="page-title">My Profile</h1>
        <Card title="Profile" className="profile-card">
          <dl className="profile-dl">
            <dt>Name</dt><dd>{user.name}</dd>
            <dt>Email</dt><dd>{user.email}</dd>
            <dt>Phone</dt><dd>{user.phoneNumber || '—'}</dd>
            <dt>Role</dt><dd><span className="badge badge-role">{user.role}</span></dd>
          </dl>
        </Card>
      </div>
    </Layout>
  );
}
