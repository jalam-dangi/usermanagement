import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';

export function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <Layout>
      <div className="page home-page">
        <h1>Welcome</h1>
        <p className="lead">
          User Management app. Sign in or create an account to access your profile and browse products.
        </p>
        {!isAuthenticated ? (
          <div className="cta">
            <Link to="/register"><Button>Create account</Button></Link>
            <Link to="/login"><Button variant="secondary">Sign in</Button></Link>
          </div>
        ) : (
          <div className="cta">
            <Link to="/profile"><Button>My Profile</Button></Link>
            <Link to="/products"><Button variant="secondary">View Products</Button></Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
