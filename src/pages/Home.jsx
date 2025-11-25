import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { initializeProductData } from '../utils/storage';

const Home = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productId: '',
    productName: '',
    startDate: new Date().toISOString().split('T')[0],
    owner: '',
    segment: '',
    type: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Generate ID if not provided
    if (!formData.productId) {
      const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
      formData.productId = `product-${date}-${Math.floor(Math.random() * 1000)}`;
    }

    // Initialize product data
    initializeProductData({
      productId: formData.productId,
      productName: formData.productName,
      startDate: formData.startDate,
      owner: formData.owner,
      segment: formData.segment,
      type: formData.type
    });

    navigate('/phase1');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1>🚀 Protokolli i Validimit të Produkteve</h1>
          <p style={{ marginTop: '1rem', fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
            Plotësoni informacionet bazë për produktin tuaj për të filluar procesin e validimit me 5 faza.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="productId">ID e Produktit:</label>
            <input
              type="text"
              id="productId"
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              placeholder="product-2025-001 (ose lini bosh për auto-generim)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="productName">Emri i Produktit / Idesë:</label>
            <input
              type="text"
              id="productName"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
              placeholder="Shkruani emrin e produktit..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="startDate">Data e Nisjes:</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="owner">Owner:</label>
            <input
              type="text"
              id="owner"
              name="owner"
              value={formData.owner}
              onChange={handleChange}
              required
              placeholder="Emri i personit përgjegjës..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="segment">Segmenti Kryesor:</label>
            <select
              id="segment"
              name="segment"
              value={formData.segment}
              onChange={handleChange}
              required
            >
              <option value="">Zgjidhni...</option>
              <option value="B2B">B2B</option>
              <option value="B2C">B2C</option>
              <option value="të dyja">Të dyja</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="type">Tipi:</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Zgjidhni...</option>
              <option value="MVP">MVP</option>
              <option value="SaaS">SaaS</option>
              <option value="Marketplace">Marketplace</option>
              <option value="Mobile App">Mobile App</option>
              <option value="AI tool">AI tool</option>
            </select>
          </div>

          <div className="btn-group" style={{ justifyContent: 'center' }}>
            <button type="submit" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              🎯 Filloni Faza 1: Research →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Home;

