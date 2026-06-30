"""Multi-model LLM router. Free defaults: Groq + Gemini. BYOK: GPT-4o, Claude, DeepSeek."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass
class LLMResponse:
    content: str
    model: str
    usage: dict


class LLMRouter:
    """Routes LLM requests to the appropriate provider."""

    async def complete(
        self,
        model: str,
        messages: list[dict],
        api_key: str | None = None,
        **kwargs: Any,
    ) -> LLMResponse:
        provider, model_name = model.split("/", 1) if "/" in model else ("groq", model)

        if provider == "groq":
            return await self._groq(model_name, messages, api_key)
        elif provider == "gemini":
            return await self._gemini(model_name, messages, api_key)
        elif provider == "openai":
            return await self._openai(model_name, messages, api_key)
        elif provider == "anthropic":
            return await self._anthropic(model_name, messages, api_key)
        elif provider == "deepseek":
            return await self._deepseek(model_name, messages, api_key)
        else:
            raise ValueError(f"Unknown LLM provider: {provider}")

    async def _groq(self, model: str, messages: list, api_key: str | None) -> LLMResponse:
        from groq import AsyncGroq
        from settings import settings
        client = AsyncGroq(api_key=api_key or settings.groq_api_key)
        resp = await client.chat.completions.create(
            model=model or "llama-3.1-70b-versatile",
            messages=messages,
        )
        return LLMResponse(
            content=resp.choices[0].message.content,
            model=resp.model,
            usage=resp.usage.model_dump(),
        )

    async def _gemini(self, model: str, messages: list, api_key: str | None) -> LLMResponse:
        import google.generativeai as genai
        from settings import settings
        genai.configure(api_key=api_key or settings.gemini_api_key)
        g_model = genai.GenerativeModel(model or "gemini-1.5-flash")
        prompt = "\n".join(m["content"] for m in messages)
        resp = await g_model.generate_content_async(prompt)
        return LLMResponse(
            content=resp.text,
            model=model or "gemini-1.5-flash",
            usage={},
        )

    async def _openai(self, model: str, messages: list, api_key: str | None) -> LLMResponse:
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=api_key)
        resp = await client.chat.completions.create(model=model or "gpt-4o", messages=messages)
        return LLMResponse(
            content=resp.choices[0].message.content,
            model=resp.model,
            usage=resp.usage.model_dump(),
        )

    async def _anthropic(self, model: str, messages: list, api_key: str | None) -> LLMResponse:
        import anthropic
        client = anthropic.AsyncAnthropic(api_key=api_key)
        system = next((m["content"] for m in messages if m["role"] == "system"), "")
        user_msgs = [m for m in messages if m["role"] != "system"]
        resp = await client.messages.create(
            model=model or "claude-sonnet-4-5",
            max_tokens=4096,
            system=system,
            messages=user_msgs,
        )
        return LLMResponse(
            content=resp.content[0].text,
            model=resp.model,
            usage={"input": resp.usage.input_tokens, "output": resp.usage.output_tokens},
        )

    async def _deepseek(self, model: str, messages: list, api_key: str | None) -> LLMResponse:
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=api_key, base_url="https://api.deepseek.com")
        resp = await client.chat.completions.create(model=model or "deepseek-chat", messages=messages)
        return LLMResponse(
            content=resp.choices[0].message.content,
            model=resp.model,
            usage=resp.usage.model_dump(),
        )


llm_router = LLMRouter()
