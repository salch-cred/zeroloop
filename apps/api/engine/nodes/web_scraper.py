"""Web Scraper Node — fetches and parses a URL."""
from __future__ import annotations

from typing import Any
import httpx
from bs4 import BeautifulSoup

from engine.nodes.base import BaseNode


class WebScraperNode(BaseNode):
    node_type = "web_scraper"
    display_name = "Web Scraper"
    description = "Scrape text content from any URL."
    icon = "🌐"

    async def run(self, inputs: dict[str, Any]) -> dict[str, Any]:
        url = inputs.get("url") or self.ctx.config.get("url", "")
        if not url:
            raise ValueError("No URL provided to Web Scraper node.")

        async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
            response = await client.get(url, headers={
                "User-Agent": "Zeroloop-Bot/1.0 (+https://zeroloop.io)"
            })
            response.raise_for_status()

        soup = BeautifulSoup(response.text, "html.parser")

        # Remove scripts, styles
        for tag in soup(["script", "style", "nav", "footer", "header"]):
            tag.decompose()

        text = " ".join(soup.get_text(separator=" ", strip=True).split())
        title = soup.title.string if soup.title else ""

        return {
            "text": text[:10000],  # cap at 10k chars
            "title": title,
            "url": str(response.url),
            "status_code": response.status_code,
        }
