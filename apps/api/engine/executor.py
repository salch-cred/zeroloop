"""DAG Executor — Kahn's algorithm with parallel batch execution."""
from __future__ import annotations

import asyncio
from collections import defaultdict, deque
from typing import Any

from engine.nodes.base import BaseNode, NodeContext, NodeResult
from engine.nodes.registry import NODE_REGISTRY


class DAGExecutor:
    """Executes a flow graph using topological sort (Kahn's algorithm).
    Nodes in the same level run in parallel.
    """

    def __init__(self, flow_def: dict, run_id: str, user_id: str):
        self.flow_def = flow_def
        self.run_id = run_id
        self.user_id = user_id
        self.nodes: dict[str, dict] = {n["id"]: n for n in flow_def["nodes"]}
        self.edges: list[dict] = flow_def.get("edges", [])
        self.results: dict[str, NodeResult] = {}
        self.snapshots: list[dict] = []  # for Time-Travel Debugger

    def _build_graph(self) -> tuple[dict, dict]:
        """Returns (in_degree, adjacency)."""
        in_degree: dict[str, int] = defaultdict(int)
        adjacency: dict[str, list[str]] = defaultdict(list)
        for node_id in self.nodes:
            in_degree[node_id]  # ensure key exists
        for edge in self.edges:
            src, dst = edge["source"], edge["target"]
            adjacency[src].append(dst)
            in_degree[dst] += 1
        return dict(in_degree), dict(adjacency)

    async def execute(self, initial_inputs: dict[str, Any] = None) -> dict:
        in_degree, adjacency = self._build_graph()
        queue: deque[str] = deque(
            [nid for nid, deg in in_degree.items() if deg == 0]
        )
        execution_order: list[list[str]] = []

        # Kahn's — collect levels
        remaining = dict(in_degree)
        visited: set[str] = set()
        while queue:
            level = list(queue)
            execution_order.append(level)
            queue.clear()
            for nid in level:
                visited.add(nid)
                for neighbor in adjacency.get(nid, []):
                    remaining[neighbor] -= 1
                    if remaining[neighbor] == 0:
                        queue.append(neighbor)

        if len(visited) != len(self.nodes):
            raise ValueError("Flow contains a cycle — cannot execute.")

        # Execute level by level (parallel within each level)
        for level in execution_order:
            tasks = [self._run_node(nid, initial_inputs) for nid in level]
            await asyncio.gather(*tasks)

        return {
            "run_id": self.run_id,
            "results": {k: v.__dict__ for k, v in self.results.items()},
            "snapshots": self.snapshots,
            "status": "completed",
        }

    async def _run_node(self, node_id: str, initial_inputs: dict | None):
        node_def = self.nodes[node_id]
        node_type = node_def["type"]
        node_cls = NODE_REGISTRY.get(node_type)
        if not node_cls:
            raise ValueError(f"Unknown node type: {node_type}")

        # Resolve inputs from upstream node results
        inputs = self._resolve_inputs(node_id, node_def, initial_inputs)

        ctx = NodeContext(
            run_id=self.run_id,
            node_id=node_id,
            user_id=self.user_id,
            config=node_def.get("config", {}),
        )

        node_instance: BaseNode = node_cls(ctx)
        result: NodeResult = await node_instance.execute(inputs)
        self.results[node_id] = result

        # Snapshot for Time-Travel Debugger
        self.snapshots.append({
            "node_id": node_id,
            "node_type": node_type,
            "inputs": inputs,
            "outputs": result.outputs,
            "error": result.error,
            "duration_ms": result.duration_ms,
        })

    def _resolve_inputs(self, node_id: str, node_def: dict, initial_inputs: dict | None) -> dict:
        inputs = {}
        if initial_inputs and not any(
            e["target"] == node_id for e in self.edges
        ):
            inputs.update(initial_inputs or {})

        for edge in self.edges:
            if edge["target"] == node_id:
                src = edge["source"]
                if src in self.results:
                    src_key = edge.get("sourceHandle", "output")
                    dst_key = edge.get("targetHandle", src_key)
                    src_outputs = self.results[src].outputs or {}
                    inputs[dst_key] = src_outputs.get(src_key)
        return inputs
