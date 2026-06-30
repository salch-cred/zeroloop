-- Zeroloop Database Schema
-- PostgreSQL 16 + pgvector

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Users
CREATE TABLE users (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email       TEXT UNIQUE NOT NULL,
    name        TEXT,
    avatar_url  TEXT,
    stripe_customer_id   TEXT,
    stripe_subscription_id TEXT,
    is_subscribed BOOLEAN DEFAULT FALSE,
    byok_keys   JSONB DEFAULT '{}',  -- encrypted BYOK API keys
    created_at  TIMESTAMPTZ DEFAULT NOW(),
    updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Workspaces
CREATE TABLE workspaces (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id    UUID REFERENCES users(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    slug        TEXT UNIQUE NOT NULL,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Flows
CREATE TABLE flows (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
    name         TEXT NOT NULL,
    description  TEXT,
    definition   JSONB NOT NULL DEFAULT '{}',  -- nodes + edges
    is_active    BOOLEAN DEFAULT TRUE,
    created_by   UUID REFERENCES users(id),
    created_at   TIMESTAMPTZ DEFAULT NOW(),
    updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Flow Versions (for Time-Travel Debugger)
CREATE TABLE flow_versions (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    flow_id     UUID REFERENCES flows(id) ON DELETE CASCADE,
    version     INTEGER NOT NULL,
    definition  JSONB NOT NULL,
    created_at  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(flow_id, version)
);

-- Runs
CREATE TABLE runs (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    flow_id     UUID REFERENCES flows(id) ON DELETE CASCADE,
    status      TEXT NOT NULL DEFAULT 'pending',  -- pending, running, completed, failed
    inputs      JSONB DEFAULT '{}',
    outputs     JSONB DEFAULT '{}',
    snapshots   JSONB DEFAULT '[]',  -- node-by-node snapshots for time-travel
    error       TEXT,
    started_at  TIMESTAMPTZ,
    finished_at TIMESTAMPTZ,
    duration_ms INTEGER,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Triggers
CREATE TABLE triggers (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    flow_id     UUID REFERENCES flows(id) ON DELETE CASCADE,
    type        TEXT NOT NULL,  -- cron, webhook, mqtt, email, slack
    config      JSONB NOT NULL DEFAULT '{}',
    is_active   BOOLEAN DEFAULT TRUE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Marketplace Agents
CREATE TABLE marketplace_items (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id   UUID REFERENCES users(id),
    name        TEXT NOT NULL,
    description TEXT,
    definition  JSONB NOT NULL,
    tags        TEXT[] DEFAULT '{}',
    installs    INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Semantic Cache (for Semantic Composting feature)
CREATE TABLE semantic_cache (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    node_type   TEXT NOT NULL,
    input_hash  TEXT NOT NULL,
    embedding   vector(1536),
    outputs     JSONB NOT NULL,
    hit_count   INTEGER DEFAULT 1,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX ON semantic_cache USING ivfflat (embedding vector_cosine_ops);

-- Indexes
CREATE INDEX idx_runs_flow_id ON runs(flow_id);
CREATE INDEX idx_runs_status ON runs(status);
CREATE INDEX idx_flows_workspace ON flows(workspace_id);
CREATE INDEX idx_flow_versions_flow ON flow_versions(flow_id);
