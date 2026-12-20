import asyncio

import pytest

import app.ai.llm_provider as llm_provider
from app.ai.llm_provider import LLMConfigurationError, OpenAIProvider
from app.core.config import settings


def test_openai_provider_requires_api_key(monkeypatch):
    monkeypatch.setattr(settings, "LLM_PROVIDER", "openai")
    monkeypatch.setattr(settings, "LLM_API_KEY", "")
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)

    with pytest.raises(LLMConfigurationError, match="neither LLM_API_KEY nor OPENAI_API_KEY"):
        llm_provider.get_llm_provider()


def test_openai_provider_accepts_standard_api_key_environment_name(monkeypatch):
    monkeypatch.setattr(settings, "LLM_PROVIDER", "openai")
    monkeypatch.setattr(settings, "LLM_API_KEY", "")
    monkeypatch.setenv("OPENAI_API_KEY", "test-key")

    provider = llm_provider.get_llm_provider()

    assert provider.api_key == "test-key"


def test_openai_provider_handles_general_questions(monkeypatch):
    request_data = {}

    class FakeResponse:
        def raise_for_status(self):
            request_data["status_checked"] = True

        def json(self):
            return {"choices": [{"message": {"content": "Photosynthesis converts light into chemical energy."}}]}

    class FakeClient:
        def __init__(self, timeout):
            request_data["timeout"] = timeout

        async def __aenter__(self):
            return self

        async def __aexit__(self, exc_type, exc_value, traceback):
            return False

        async def post(self, url, json, headers):
            request_data["url"] = url
            request_data["payload"] = json
            return FakeResponse()

    monkeypatch.setattr(llm_provider.httpx, "AsyncClient", FakeClient)
    provider = OpenAIProvider(api_key="test-key")
    answer = asyncio.run(
        provider.generate_response(
            prompt="Explain photosynthesis.",
            system_prompt="Answer the user's question directly.",
        )
    )

    assert answer == "Photosynthesis converts light into chemical energy."
    assert request_data["payload"]["messages"][1]["content"] == "Explain photosynthesis."
    assert request_data["status_checked"] is True
    assert provider.is_demo is False
