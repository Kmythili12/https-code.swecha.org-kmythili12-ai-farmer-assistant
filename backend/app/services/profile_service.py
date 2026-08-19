from app.schemas.domain import FarmerProfileSchema

class ProfileService:
    def __init__(self):
        # Default in-memory profile for single farmer MVP / session
        self.profile = FarmerProfileSchema(
            id=1,
            name="Ramesh Kumar",
            preferred_language="en",
            location="Warangal",
            district="Warangal",
            state="Telangana",
            land_size_acres=3.5,
            soil_type="Red soil",
            irrigation_type="Borewell",
            major_crops="Paddy, Groundnut"
        )

    def get_profile(self) -> FarmerProfileSchema:
        return self.profile

    def update_profile(self, new_profile: FarmerProfileSchema) -> FarmerProfileSchema:
        self.profile = new_profile
        return self.profile

profile_service = ProfileService()
