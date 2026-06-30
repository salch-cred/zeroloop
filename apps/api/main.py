from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from routers import flows, runs, nodes, auth, billing, marketplace
from db import engine, Base


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown
    await engine.dispose()


app = FastAPI(
    title="Zeroloop API",
    version="0.1.0",
    description="AI workflow automation platform API",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://zeroloop.io"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router,        prefix="/auth",        tags=["auth"])
app.include_router(flows.router,       prefix="/flows",       tags=["flows"])
app.include_router(runs.router,        prefix="/runs",        tags=["runs"])
app.include_router(nodes.router,       prefix="/nodes",       tags=["nodes"])
app.include_router(billing.router,     prefix="/billing",     tags=["billing"])
app.include_router(marketplace.router, prefix="/marketplace", tags=["marketplace"])


@app.get("/health")
async def health():
    return {"status": "ok", "version": "0.1.0"}
