def test_health_check(client):
    """Testa se o endpoint de health check retorna 200 OK e a mensagem esperada."""
    response = client.get("/health/")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "service": "Seleção FESF-SUS API"}

def test_root_endpoint(client):
    """Testa se a raiz da API retorna a mensagem de boas vindas."""
    response = client.get("/")
    assert response.status_code == 200
    assert "Seleção FESF-SUS API está online!" in response.json()["message"]
