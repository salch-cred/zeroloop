# Contributing to Zeroloop

Thanks for your interest! Here's how to get started.

## Setup

1. Fork the repo
2. Clone your fork
3. Follow the Quick Start in `README.md`

## Branch naming

- `feat/your-feature`
- `fix/bug-description`
- `chore/task-name`

## Commit style

We use conventional commits:
- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation
- `chore:` maintenance
- `refactor:` code refactoring

## Pull Requests

- Keep PRs focused and small
- Add tests for new nodes
- Update docs if needed

## Adding a new Node

1. Create `apps/api/engine/nodes/your_node.py`
2. Inherit from `BaseNode`, implement `run()`
3. Register in `apps/api/engine/nodes/registry.py`
4. Add the frontend node definition in `apps/web/src/nodes/`
