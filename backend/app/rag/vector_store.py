import math
import re
from typing import List, Dict, Any, Tuple
import logging

logger = logging.getLogger(__name__)

def tokenize(text: str) -> List[str]:
    # Extract lowercased word tokens (supporting English & basic Telugu script tokens)
    return [w for w in re.findall(r'\w+', text.lower()) if len(w) > 1]

class LocalVectorStore:
    def __init__(self):
        self.documents: List[Dict[str, Any]] = []

    def add_documents(self, docs: List[Dict[str, Any]]):
        """
        Each document item should have:
        - id
        - title
        - content
        - source
        - crop_id
        - metadata
        """
        for doc in docs:
            tokens = tokenize(doc.get("content", "") + " " + doc.get("title", ""))
            doc["tokens"] = tokens
            self.documents.append(doc)
        logger.info(f"Loaded {len(docs)} documents into LocalVectorStore.")

    def search(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        if not self.documents:
            return []

        query_tokens = set(tokenize(query))
        if not query_tokens:
            return self.documents[:top_k]

        scored_docs: List[Tuple[float, Dict[str, Any]]] = []

        for doc in self.documents:
            doc_tokens = doc.get("tokens", [])
            if not doc_tokens:
                continue

            # Token overlap & TF-IDF style frequency score
            intersection = query_tokens.intersection(set(doc_tokens))
            score = len(intersection) / (math.sqrt(len(query_tokens) * len(doc_tokens)) + 1e-5)
            
            # Boost score if query terms match crop name or title
            title = doc.get("title", "").lower()
            crop_id = doc.get("crop_id", "").lower()
            for q_term in query_tokens:
                if q_term in title or q_term in crop_id:
                    score += 0.3

            if score > 0.01:
                scored_docs.append((score, doc))

        scored_docs.sort(key=lambda x: x[0], reverse=True)
        return [doc for _, doc in scored_docs[:top_k]]

vector_store_instance = LocalVectorStore()
