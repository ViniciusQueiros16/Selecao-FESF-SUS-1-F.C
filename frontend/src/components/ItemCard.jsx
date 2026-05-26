export default function ItemCard({ item, onEdit, onDelete }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{item.name}</h3>
        <span className={`badge ${item.available ? 'badge-success' : 'badge-warning'}`}>
          {item.available ? 'Disponível' : 'Indisponível'}
        </span>
      </div>
      
      <p className="card-desc">
        {item.description || 'Sem descrição.'}
      </p>
      
      <div className="card-footer">
        <div className="price">{formatPrice(item.price)}</div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn-icon" 
            onClick={() => onEdit(item)}
            title="Editar item"
          >
            ✏️
          </button>
          <button 
            className="btn-icon" 
            onClick={() => {
              if(window.confirm('Tem certeza que deseja excluir este item?')) {
                onDelete(item.id);
              }
            }}
            title="Excluir item"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
