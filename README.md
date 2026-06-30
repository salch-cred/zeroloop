# ⚡ Zeroloop

> **The AI workflow automation platform no one else could build.**  
> $1/month. Unlimited everything. No credits. No tricks.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Tech: Next.js 14](https://img.shields.io/badge/Frontend-Next.js%2014-black)](https://nextjs.org)
[![Tech: FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688)](https://fastapi.tiangolo.com)
[![Tech: Temporal](https://img.shields.io/badge/Orchestration-Temporal-blue)](https://temporal.io)

---

## 🧠 What is Zeroloop?

Zeroloop is a next-generation AI workflow automation canvas — think Gumloop or Make.com, but with features no competitor has shipped:

| Feature | Description |
|---|---|
| 🦠 **Workflow Immune System** | Background AI monitors all flows 24/7, quarantines bad runs, proposes patches |
| 🕰️ **Time-Travel Debugger** | Step through any past run node-by-node, mutate inputs mid-replay |
| 🥊 **Adversarial Debate Nodes** | 3 AI personas (Skeptic, Optimist, Devil's Advocate) argue → synthesize stronger answers |
| 🌙 **Workflow Dreaming** | Overnight stress-tests with 1000s of synthetic edge cases |
| 🔍 **Flow Smell Detector** | Linter catches broken patterns before you run |
| ♻️ **Semantic Composting** | Intermediate results cached by semantic similarity, reused across flows |
| 📡 **IoT / Physical Triggers** | First-class MQTT, webhook, sensor, and geofence triggers |
| 🤖 **Self-Rewriting Workflows** | Flows that detect failure patterns and open Auto-PRs to fix themselves |

---

## 💰 Pricing

**$1/month. Everything included.**

- ✅ Unlimited flows & runs
- ✅ All marketplace agents free
- ✅ Multi-model AI (Groq, Gemini Flash, GPT-4o BYOK, Claude BYOK)
- ✅ Self-host option (docker-compose)
- ✅ Time-Travel Debugger
- ✅ Workflow Immune System
- ✅ No credits. No limits. No tricks.

Enterprise: custom pricing (SSO/SCIM, RBAC, SLA, VPC)

---

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| **Frontend** | Next.js 14, React Flow (`@xyflow/react`), Tailwind CSS, shadcn/ui, Motion |
| **Backend** | Python FastAPI, SQLAlchemy async, Alembic |
| **Orchestration** | Temporal OSS (Python SDK) |
| **Database** | PostgreSQL + pgvector, Redis |
| **LLMs (free)** | Groq Llama-3-70b, Gemini Flash |
| **LLMs (BYOK)** | GPT-4o, Claude Sonnet, DeepSeek-R2 |
| **Auth** | Supabase Auth |
| **Billing** | Stripe ($1/month flat) |
| **Infra** | Oracle Cloud ARM free tier, Caddy (auto-TLS), Cloudflare R2 |
| **Monorepo** | Turborepo + pnpm |

---

## 📁 Project Structure

```
zeroloop/
├── apps/
│   ├── web/          # Next.js 14 frontend
│   └── api/          # FastAPI backend
├── workers/
│   ├── executor/     # DAG executor (Temporal worker)
│   ├── immune/       # Workflow Immune System worker
│   └── browser/      # Playwright browser worker
├── packages/
│   ├── ui/           # Shared React components
│   └── types/        # Shared TypeScript types
├── docker/
│   └── docker-compose.yml
├── infra/
│   └── oracle/setup.sh
├── turbo.json
└── pnpm-workspace.yaml
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- Docker + Docker Compose
- pnpm

### 1. Clone & install
```bash
git clone https://github.com/salch-cred/zeroloop.git
cd zeroloop
pnpm install
```

### 2. Start local services
```bash
docker compose -f docker/docker-compose.yml up -d
```

### 3. Setup backend
```bash
cd apps/api
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
uvicorn main:app --reload --port 8000
```

### 4. Start frontend
```bash
cd apps/web
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📋 10-Week Build Checklist

- [ ] **Week 1-2** — Monorepo, DB schema, auth, Stripe $1 billing
- [ ] **Week 3-4** — Canvas UI (React Flow), node palette, basic DAG executor
- [ ] **Week 5-6** — LLM router, core nodes (Ask AI, Scraper, Loop, Condition)
- [ ] **Week 7** — Workflow Immune System, Time-Travel Debugger
- [ ] **Week 8** — Adversarial Debate Nodes, Flow Smell Detector
- [ ] **Week 9** — Marketplace, BYOK, Semantic Composting cache
- [ ] **Week 10** — Polish, landing page, launch on Product Hunt

---

## 📄 License

MIT © 2026 Zeroloop
