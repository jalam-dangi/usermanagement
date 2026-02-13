import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Layout } from '../components/Layout';

export function Dashboard() {
  const { user, isAdmin } = useAuth();

  return (
    <Layout>
      <div className="page">
        <h1 className="page-title">Dashboard</h1>
        <p className="text-muted">Hello, <strong style={{ color: '#0f172a' }}>{user?.name || user?.email}</strong>. Choose an option below.</p>
        <div className="dashboard-links">
          <Link to="/profile">View my profile</Link>
          <Link to="/products">View products</Link>
          {isAdmin && (
            <>
              <Link to="/admin/users">Manage users</Link>
              <Link to="/admin/products">Manage products</Link>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
