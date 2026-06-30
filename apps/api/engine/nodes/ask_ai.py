"""Ask AI Node — multi-model LLM call with free defaults + BYOK."""
from __future__ import annotations

from typing import Any

from engine.nodes.base import BaseNode, NodeContext
from engine.llm_router import llm_router


class AskAINode(BaseNode):
    node_type = "ask_ai"
    display_name = "Ask AI"
    description = "Send a prompt to an LLM and get a response."
    icon = "🤖"

    async def run(self, inputs: dict[str, Any]) -> dict[str, Any]:
        prompt = inputs.get("prompt") or self.ctx.config.get("prompt", "")
        model = self.ctx.config.get("model", "groq/llama-3-70b")
        system = self.ctx.config.get("system_prompt", "You are a helpful assistant.")
        byok = self.ctx.config.get("api_key")  # user's own key

        response = await llm_router.complete(
            model=model,
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": str(prompt)},
            ],
            api_key=byok,
        )

        return {
            "output": response.content,
            "model_used": response.model,
            "tokens_used": response.usage,
        }
