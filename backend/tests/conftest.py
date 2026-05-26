import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.routes.items import _db
from app.models import Item

@pytest.fixture
def client():
    """Fixture que provê o TestClient do FastAPI para os testes."""
    return TestClient(app)

@pytest.fixture(autouse=True)
def reset_db():
    """Fixture que reseta o banco de dados em memória antes de cada teste."""
    _db.clear()
    _db.extend([
        Item(id=1, name="Produto A", description="Descrição do produto A", price=29.99, available=True),
        Item(id=2, name="Produto B", description="Descrição do produto B", price=49.90, available=True),
        Item(id=3, name="Produto C", description="Descrição do produto C", price=15.00, available=False),
    ])
    # Reseta o next_id no módulo items
    import app.routes.items as items_module
    items_module._next_id = 4
    yield
