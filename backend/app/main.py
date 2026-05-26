import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import items, health

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Gerencia o ciclo de vida da aplicação (startup/shutdown)."""
    logger.info("🚀 Seleção FESF-SUS API iniciando...")
    logger.info("📄 Documentação disponível em /docs")
    yield
    logger.info("🛑 Seleção FESF-SUS API encerrando...")


app = FastAPI(
    title="Seleção FESF-SUS API",
    description=(
        "API desenvolvida em FastAPI para o processo seletivo FESF-SUS 2026.\n\n"
    description="API desenvolvida em FastAPI para o processo seletivo FESF-SUS 2026. Projeto avaliativo para a vaga de Desenvolvedor Full Stack Python React Júnior.",
    version="1.0.0",
    contact={
        "name": "Vinicius Queirós Muniz",
        "url": "https://github.com/ViniciusQueiros16",
        "email": "vinny.queiyros16@gmail.com",
    },
    license_info={
        "name": "MIT",
    },
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/health", tags=["Health"])
app.include_router(items.router, prefix="/items", tags=["Items"])


@app.get("/", tags=["Root"])
def root():
    return {"message": "Seleção FESF-SUS API está online!", "docs": "/docs"}
