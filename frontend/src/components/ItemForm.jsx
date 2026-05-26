'use client';
import { useState, useEffect } from 'react';

export default function ItemForm({ initialData, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    available: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        price: initialData.price || '',
        available: initialData.available !== undefined ? initialData.available : true
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const dataToSubmit = {
        ...formData,
        price: parseFloat(formData.price)
      };
      await onSubmit(dataToSubmit);
    } catch (error) {
      console.error(error);
      alert('Erro ao salvar item.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target.className === 'modal-overlay') onClose();
    }}>
      <div className="modal-content">
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>
          {initialData ? 'Editar Item' : 'Novo Item'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nome do Item *</label>
            <input
              type="text"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ex: Monitor de Pressão"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Descrição</label>
            <textarea
              name="description"
              className="form-input"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Detalhes do item..."
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Preço (R$) *</label>
            <input
              type="number"
              name="price"
              step="0.01"
              min="0"
              className="form-input"
              value={formData.price}
              onChange={handleChange}
              required
              placeholder="0.00"
            />
          </div>
          
          <div className="form-group">
            <label className="switch-label">
              <input
                type="checkbox"
                name="available"
                className="hidden-input"
                checked={formData.available}
                onChange={handleChange}
              />
              <div className="switch"></div>
              <span>Item Disponível no Estoque</span>
            </label>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button 
              type="button" 
              className="btn" 
              onClick={onClose}
              disabled={loading}
              style={{ backgroundColor: 'transparent', border: '1px solid var(--border)' }}
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Salvar Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
