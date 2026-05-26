# Seleção FESF-SUS 2026

![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111.0-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

Este projeto foi desenvolvido como parte do processo seletivo da FESF-SUS (Edital 01/2026) para a vaga de **Desenvolvedor Full Stack Python React Júnior**.

A aplicação consiste em um sistema de cadastro e gerenciamento de itens com uma interface moderna, projetada com os padrões visuais alinhados à área de saúde.

## 🏗 Arquitetura

O projeto adota uma arquitetura conteinerizada, separando claramente o Frontend e o Backend:

```
[ Frontend (Next.js) ] <--- HTTP/REST ---> [ Backend (FastAPI) ] <---> [ In-Memory DB ]
     Porta 3000                                 Porta 8000
```

## 🛠 Tecnologias

| Camada | Tecnologias Utilizadas |
|--------|-----------------------|
| **Frontend** | React 18, Next.js 14 (App Router), CSS Modules/Vanilla CSS |
| **Backend** | Python 3.12, FastAPI, Pydantic |
| **Testes** | Pytest, Pytest-Asyncio |
| **DevOps** | Docker, Docker Compose, GitHub Actions |

## 🚀 Como Executar

### Pré-requisitos
- Docker e Docker Compose instalados.

### Rodando com Docker (Recomendado)
1. Clone o repositório.
2. Na raiz do projeto, execute:
```bash
docker-compose up --build
```
3. Acesse a aplicação:
   - **Frontend:** http://localhost:3000
   - **API Docs (Swagger):** http://localhost:8000/docs

## 📖 API Endpoints

A documentação interativa da API está disponível em `/docs`.

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/health/` | Verifica o status da API |
| `GET` | `/items/` | Lista todos os itens |
| `GET` | `/items/{id}` | Retorna um item pelo ID |
| `POST` | `/items/` | Cria um novo item |
| `PUT` | `/items/{id}` | Atualiza um item existente |
| `DELETE` | `/items/{id}` | Remove um item |

## 🧪 Executando Testes

Para rodar os testes automatizados do backend:

```bash
cd backend
pip install -r requirements.txt
pytest -v
```

## 📁 Estrutura do Projeto

```
.
├── backend/            # API FastAPI
│   ├── app/            # Código fonte principal
│   ├── tests/          # Testes unitários com pytest
│   ├── Dockerfile      
│   └── requirements.txt
├── frontend/           # Aplicação Web
│   ├── src/            # Componentes e páginas Next.js
│   ├── Dockerfile      
│   └── package.json
└── docker-compose.yml  # Orquestração dos containers
```

## 👨‍💻 Autor

**Vinicius Queirós Muniz**
- 💼 Engenheiro de Software & Dados
- 📍 Salvador, Brasil
- 🔗 [GitHub](https://github.com/ViniciusQueiros16)
- ✉️ vinny.queiyros16@gmail.com

---
*Desenvolvido com 💙 para a seleção FESF-SUS.*
