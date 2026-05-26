from fastapi import APIRouter, HTTPException
from typing import List
from app.models import Item, ItemCreate, ItemUpdate

router = APIRouter()

# In-memory database for demo
_db: List[Item] = [
    Item(id=1, name="Produto A", description="Descrição do produto A", price=29.99, available=True),
    Item(id=2, name="Produto B", description="Descrição do produto B", price=49.90, available=True),
    Item(id=3, name="Produto C", description="Descrição do produto C", price=15.00, available=False),
]
_next_id = 4


@router.get("/", response_model=List[Item])
def list_items():
    """Lista todos os itens."""
    return _db


@router.get("/{item_id}", response_model=Item)
def get_item(item_id: int):
    """Retorna um item pelo ID."""
    for item in _db:
        if item.id == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item não encontrado")


@router.post("/", response_model=Item, status_code=201)
def create_item(payload: ItemCreate):
    """Cria um novo item."""
    global _next_id
    new_item = Item(id=_next_id, **payload.dict())
    _db.append(new_item)
    _next_id += 1
    return new_item


@router.put("/{item_id}", response_model=Item)
def update_item(item_id: int, payload: ItemUpdate):
    """Atualiza um item existente."""
    for i, item in enumerate(_db):
        if item.id == item_id:
            updated = item.dict()
            for key, value in payload.dict(exclude_unset=True).items():
                updated[key] = value
            _db[i] = Item(**updated)
            return _db[i]
    raise HTTPException(status_code=404, detail="Item não encontrado")


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: int):
    """Remove um item pelo ID."""
    for i, item in enumerate(_db):
        if item.id == item_id:
            _db.pop(i)
            return
    raise HTTPException(status_code=404, detail="Item não encontrado")
