'use client';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import { getItems, createItem, updateItem, deleteItem } from '../lib/api';

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await getItems();
      setItems(data);
      setError(null);
    } catch (err) {
      setError('Falha ao carregar os dados. Verifique se o backend (FastAPI) está rodando.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleOpenForm = (item = null) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  const handleSaveItem = async (formData) => {
    try {
      if (editingItem) {
        await updateItem(editingItem.id, formData);
      } else {
        await createItem(formData);
      }
      await fetchItems();
      handleCloseForm();
    } catch (err) {
      throw err;
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteItem(id);
      await fetchItems();
    } catch (err) {
      alert('Erro ao excluir item.');
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      
      <main className="main-container">
        <div className="dashboard-header">
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Painel de Suprimentos</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Gerencie o catálogo de itens e equipamentos
            </p>
          </div>
          
          <button className="btn btn-primary" onClick={() => handleOpenForm()}>
            <span style={{ fontSize: '1.2rem' }}>+</span> Adicionar Item
          </button>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', marginBottom: '2rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            ⚠️ {error}
          </div>
        )}

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <div style={{ animation: 'pulse 2s infinite', color: 'var(--primary)' }}>Carregando dados...</div>
          </div>
        ) : items.length === 0 && !error ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>Nenhum item cadastrado</h3>
            <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>
              Comece adicionando seu primeiro item ao catálogo.
            </p>
            <button className="btn btn-primary" onClick={() => handleOpenForm()}>
              Criar Primeiro Item
            </button>
          </div>
        ) : (
          <div className="items-grid">
            {items.map(item => (
              <ItemCard 
                key={item.id} 
                item={item} 
                onEdit={handleOpenForm}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        )}
      </main>

      {isFormOpen && (
        <ItemForm 
          initialData={editingItem} 
          onSubmit={handleSaveItem} 
          onClose={handleCloseForm} 
        />
      )}
    </>
  );
}
