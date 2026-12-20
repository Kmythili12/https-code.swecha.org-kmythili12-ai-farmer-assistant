from fastapi import APIRouter, Query
from app.services.firecrawl_service import firecrawl_service

router = APIRouter()


@router.get("/crawl-url")
async def crawl_url(
    url: str = Query(..., description="URL to crawl"),
    options: str = Query(None, description="JSON options for crawling"),
):
    """Crawl a URL and extract content using Firecrawl."""
    options_dict = {}
    if options:
        import json
        try:
            options_dict = json.loads(options)
        except json.JSONDecodeError:
            pass
    result = await firecrawl_service.crawl_url(url, options_dict)
    return result


@router.get("/scrape-url")
async def scrape_url(
    url: str = Query(..., description="URL to scrape"),
    options: str = Query(None, description="JSON options for scraping"),
):
    """Scrape a URL and get cleaned content using Firecrawl."""
    options_dict = {}
    if options:
        import json
        try:
            options_dict = json.loads(options)
        except json.JSONDecodeError:
            pass
    result = await firecrawl_service.scrape_url(url, options_dict)
    return result


@router.post("/crawl-batch")
async def crawl_batch(
    urls: str = Query(..., description="Comma-separated list of URLs to crawl"),
    options: str = Query(None, description="JSON options for crawling"),
):
    """Crawl multiple URLs batchily using Firecrawl."""
    url_list = [u.strip() for u in urls.split(",") if u.strip()]
    options_dict = {}
    if options:
        import json
        try:
            options_dict = json.loads(options)
        except json.JSONDecodeError:
            pass
    results = await firecrawl_service.crawl_batch(url_list, options_dict)
    return results


@router.get("/search")
async def search(
    query: str = Query(..., description="Search query"),
    options: str = Query(None, description="JSON options for search"),
):
    """Search the web using Firecrawl."""
    options_dict = {}
    if options:
        import json
        try:
            options_dict = json.loads(options)
        except json.JSONDecodeError:
            pass
    result = await firecrawl_service.search(query, options_dict)
    return result


@router.get("/crawl-status/{crawl_id}")
async def get_crawl_status(
    crawl_id: str = Query(..., description="Crawl job ID to check status"),
):
    """Check the status of a Firecrawl crawl job."""
    result = await firecrawl_service.get_crawl_status(crawl_id)
    return result