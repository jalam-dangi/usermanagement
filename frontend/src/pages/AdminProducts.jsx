import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Spinner } from '../components/Spinner';
import { Alert } from '../components/Alert';
import * as productsApi from '../api/productsApi';

export function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', imageUrl: '' });

  const loadProducts = () => {
    setLoading(true);
    productsApi
      .getAllProducts()
      .then((res) => setProducts(res.data?.data || res.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load products'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const resetForm = () => {
    setForm({ name: '', description: '', imageUrl: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name?.trim()) return;
    productsApi
      .createProduct(form)
      .then(() => {
        resetForm();
        loadProducts();
      })
      .catch((err) => setError(err.response?.data?.message || 'Create failed'));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editingId || !form.name?.trim()) return;
    productsApi
      .updateProduct(editingId, form)
      .then(() => {
        resetForm();
        loadProducts();
      })
      .catch((err) => setError(err.response?.data?.message || 'Update failed'));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this product?')) return;
    productsApi
      .deleteProduct(id)
      .then(() => loadProducts())
      .catch((err) => setError(err.response?.data?.message || 'Delete failed'));
  };

  const startEdit = (p) => {
    setForm({ name: p.name, description: p.description || '', imageUrl: p.imageUrl || '' });
    setEditingId(p.id);
    setShowForm(true);
  };

  if (loading && products.length === 0) return <Layout><div className="page"><Spinner /></div></Layout>;

  return (
    <Layout>
      <div className="page">
        <h1 className="page-title">Manage Products</h1>
        <p className="text-muted">Add, edit, and remove products.</p>
        {error && <Alert variant="danger" onDismiss={() => setError('')}>{error}</Alert>}
        <Button onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: '', description: '', imageUrl: '' }); }}>
          Add Product
        </Button>
        {showForm && (
          <form
            className="form card form-card"
            onSubmit={editingId ? handleUpdate : handleCreate}
          >
            <Input
              label="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
            />
            <Input
              label="Image URL"
              value={form.imageUrl}
              onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
            />
            <div className="form-actions">
              <Button type="submit">{editingId ? 'Update' : 'Create'}</Button>
              <Button type="button" variant="secondary" onClick={resetForm}>Cancel</Button>
            </div>
          </form>
        )}
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Created by</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{(p.description || '').slice(0, 50)}{(p.description?.length > 50 ? '…' : '')}</td>
                  <td>{p.createdByName || '—'}</td>
                  <td>
                    <Button variant="secondary" onClick={() => startEdit(p)}>Edit</Button>
                    <Button variant="danger" onClick={() => handleDelete(p.id)}>Delete</Button>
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
