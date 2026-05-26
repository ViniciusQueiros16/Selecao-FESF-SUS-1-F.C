def test_list_items(client):
    """Testa a listagem de todos os itens."""
    response = client.get("/items/")
    assert response.status_code == 200
    items = response.json()
    assert len(items) == 3
    assert items[0]["name"] == "Produto A"

def test_get_item(client):
    """Testa a busca de um item específico pelo ID."""
    response = client.get("/items/1")
    assert response.status_code == 200
    item = response.json()
    assert item["id"] == 1
    assert item["name"] == "Produto A"

def test_get_item_not_found(client):
    """Testa a busca de um item que não existe."""
    response = client.get("/items/999")
    assert response.status_code == 404
    assert response.json()["detail"] == "Item não encontrado"

def test_create_item(client):
    """Testa a criação de um novo item."""
    new_item_data = {
        "name": "Produto D",
        "description": "Nova descrição",
        "price": 99.99,
        "available": True
    }
    response = client.post("/items/", json=new_item_data)
    assert response.status_code == 201
    created_item = response.json()
    assert created_item["id"] == 4
    assert created_item["name"] == "Produto D"
    
    # Verifica se realmente foi adicionado na listagem
    list_response = client.get("/items/")
    assert len(list_response.json()) == 4

def test_create_item_validation_error(client):
    """Testa se a validação do Pydantic barra dados incompletos."""
    bad_data = {
        "description": "Falta o nome e preco"
    }
    response = client.post("/items/", json=bad_data)
    assert response.status_code == 422 # Unprocessable Entity

def test_update_item(client):
    """Testa a atualização parcial de um item existente."""
    update_data = {
        "price": 19.99
    }
    response = client.put("/items/1", json=update_data)
    assert response.status_code == 200
    updated_item = response.json()
    assert updated_item["id"] == 1
    assert updated_item["price"] == 19.99
    assert updated_item["name"] == "Produto A" # Nome deve continuar o mesmo

def test_delete_item(client):
    """Testa a remoção de um item."""
    response = client.delete("/items/1")
    assert response.status_code == 204
    
    # Verifica se foi realmente removido
    verify_response = client.get("/items/1")
    assert verify_response.status_code == 404

def test_delete_item_not_found(client):
    """Testa tentar deletar um item que não existe."""
    response = client.delete("/items/999")
    assert response.status_code == 404
