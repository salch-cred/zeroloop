"""Node type registry — maps node_type strings to node classes."""
from engine.nodes.ask_ai import AskAINode
from engine.nodes.web_scraper import WebScraperNode
from engine.nodes.base import BaseNode
from typing import Type

NODE_REGISTRY: dict[str, Type[BaseNode]] = {
    AskAINode.node_type:      AskAINode,
    WebScraperNode.node_type: WebScraperNode,
    # Add more nodes here as they are built
}
