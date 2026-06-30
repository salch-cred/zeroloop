"""Base node abstract class for all Zeroloop nodes."""
from __future__ import annotations

import time
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any


@dataclass
class NodeContext:
    run_id: str
    node_id: str
    user_id: str
    config: dict = field(default_factory=dict)


@dataclass
class NodeResult:
    outputs: dict[str, Any] = field(default_factory=dict)
    error: str | None = None
    duration_ms: float = 0.0
    metadata: dict = field(default_factory=dict)


class BaseNode(ABC):
    """All nodes must inherit from BaseNode and implement `run`."""

    node_type: str = "base"
    display_name: str = "Base Node"
    description: str = ""
    icon: str = "⚙️"

    def __init__(self, ctx: NodeContext):
        self.ctx = ctx

    async def execute(self, inputs: dict[str, Any]) -> NodeResult:
        start = time.monotonic()
        try:
            outputs = await self.run(inputs)
            return NodeResult(
                outputs=outputs,
                duration_ms=(time.monotonic() - start) * 1000,
            )
        except Exception as e:
            return NodeResult(
                error=str(e),
                duration_ms=(time.monotonic() - start) * 1000,
            )

    @abstractmethod
    async def run(self, inputs: dict[str, Any]) -> dict[str, Any]:
        """Implement node logic here. Return a dict of output values."""
        ...
