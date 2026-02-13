import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Spinner } from '../components/Spinner';
import { Alert } from '../components/Alert';
import * as productsApi from '../api/productsApi';

export function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    productsApi
      .getAllProducts()
      .then((res) => setProducts(res.data?.data || res.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Layout><div className="page"><Spinner /></div></Layout>;
  if (error) return <Layout><div className="page"><Alert variant="danger">{error}</Alert></div></Layout>;

  return (
    <Layout>
      <div className="page">
        <h1 className="page-title">Products</h1>
        <p>Browse products added by administrators.</p>
        <div className="product-grid">
          {products.length === 0 ? (
            <p className="text-muted">No products yet. Admins can add products from Manage Products.</p>
          ) : (
            products.map((p) => (
              <Card key={p.id} title={p.name}>
                {p.description && <p>{p.description}</p>}
                {p.imageUrl && <img src={p.imageUrl} alt="" className="product-img" />}
                <small>By {p.createdByName || 'Admin'}</small>
              </Card>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
