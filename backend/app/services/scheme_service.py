import json
import os
from typing import List, Optional
from app.schemas.domain import SchemeResponse

class SchemeService:
    def __init__(self, data_path: str = "data/schemes/schemes.json"):
        self.schemes: List[SchemeResponse] = []
        if os.path.exists(data_path):
            with open(data_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                self.schemes = [SchemeResponse(**item) for item in data]

    def get_schemes(self, search: Optional[str] = None, category: Optional[str] = None) -> List[SchemeResponse]:
        filtered = self.schemes
        if category:
            cat_lower = category.lower()
            filtered = [s for s in filtered if cat_lower in s.category.lower()]
        
        if search:
            s_lower = search.lower()
            filtered = [
                s for s in filtered 
                if s_lower in s.name.lower() or 
                s_lower in (s.telugu_name or "").lower() or 
                s_lower in s.description.lower() or
                s_lower in s.eligibility.lower()
            ]

        return filtered

scheme_service = SchemeService()
