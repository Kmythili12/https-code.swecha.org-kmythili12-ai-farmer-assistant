import logging
from typing import List, Dict, Any, Optional
import httpx
from app.core.config import settings

logger = logging.getLogger(__name__)


class FirecrawlService:
    """Service for interacting with Firecrawl API for web crawling and scraping."""

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.FIRECRAWL_API_KEY
        if not self.api_key:
            logger.warning("FIRECRAWL_API_KEY not configured. Firecrawl service will use mock mode.")
        self.base_url = "https://api.firecrawl.dev/v1"
        self.timeout = 60.0

    async def crawl_url(self, url: str, options: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Crawl a single URL and return extracted content."""
        if not self.api_key:
            return {"error": "FIRECRAWL_API_KEY not configured", "content": ""}

        url = f"{self.base_url}/crawl"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        payload = {
            "url": url,
            **(options or {}),
        }

        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                resp = await client.post(url, json=payload, headers=headers)
                resp.raise_for_status()
                return resp.json()
        except httpx.HTTPError as e:
            logger.error(f"Firecrawl crawl error: {e}")
            return {"error": str(e), "content": ""}

    async def scrape_url(self, url: str, options: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Scrape a single URL and return cleaned content."""
        if not self.api_key:
            return {"error": "FIRECRAWL_API_KEY not configured", "content": ""}

        url = f"{self.base_url}/scrape"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        payload = {
            "url": url,
            **(options or {}),
        }

        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                resp = await client.post(url, json=payload, headers=headers)
                resp.raise_for_status()
                return resp.json()
        except httpx.HTTPError as e:
            logger.error(f"Firecrawl scrape error: {e}")
            return {"error": str(e), "content": ""}

    async def crawl_batch(self, urls: List[str], options: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        """Crawl multiple URLs batchily."""
        if not self.api_key:
            return [{"error": "FIRECRAWL_API_KEY not configured", "content": ""} for _ in urls]

        results = []
        for url in urls:
            result = await self.crawl_url(url, options)
            results.append(result)
        return results

    async def search(self, query: str, options: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Search the web using Firecrawl."""
        if not self.api_key:
            return {"error": "FIRECRAWL_API_KEY not configured", "content": ""}

        url = f"{self.base_url}/search"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        payload = {
            "query": query,
            **(options or {}),
        }

        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                resp = await client.post(url, json=payload, headers=headers)
                resp.raise_for_status()
                return resp.json()
        except httpx.HTTPError as e:
            logger.error(f"Firecrawl search error: {e}")
            return {"error": str(e), "content": ""}

    async def get_crawl_status(self, crawl_id: str) -> Dict[str, Any]:
        """Check the status of a crawl job."""
        if not self.api_key:
            return {"error": "FIRECRAWL_API_KEY not configured", "status": "pending"}

        url = f"{self.base_url}/crawl/{crawl_id}"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
        }

        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                resp = await client.get(url, headers=headers)
                resp.raise_for_status()
                return resp.json()
        except httpx.HTTPError as e:
            logger.error(f"Firecrawl status check error: {e}")
            return {"error": str(e), "status": "error"}