import httpx
import logging
from typing import Dict, Any, Optional
from app.core.config import settings
from app.schemas.domain import WeatherResponse, DailyForecast

logger = logging.getLogger(__name__)

class WeatherService:
    async def get_weather(self, lat: float = 17.9784, lon: float = 79.5941, location_name: str = "Warangal, Telangana") -> WeatherResponse:
        if settings.WEATHER_API_KEY:
            try:
                url = f"{settings.WEATHER_API_URL}/weather"
                params = {
                    "lat": lat,
                    "lon": lon,
                    "appid": settings.WEATHER_API_KEY,
                    "units": "metric"
                }
                async with httpx.AsyncClient(timeout=5.0) as client:
                    resp = await client.get(url, params=params)
                    if resp.status_code == 200:
                        data = resp.json()
                        temp = data["main"]["temp"]
                        humidity = data["main"]["humidity"]
                        condition = data["weather"][0]["description"].title()
                        wind_speed = data["wind"]["speed"]
                        rain_val = data.get("rain", {}).get("1h", 0.0)

                        advice = self._generate_farming_weather_advice(temp, humidity, rain_val > 0)

                        return WeatherResponse(
                            location=data.get("name", location_name),
                            latitude=lat,
                            longitude=lon,
                            temperature=round(temp, 1),
                            humidity=humidity,
                            rainfall=rain_val,
                            wind_speed=round(wind_speed, 1),
                            condition=condition,
                            rain_probability=80 if rain_val > 0 else 20,
                            forecast=self._get_demo_forecast(),
                            farming_advice=advice,
                            is_demo_data=False
                        )
            except Exception as e:
                logger.error(f"Failed to fetch live weather: {e}. Falling back to demo weather data.")

        # Demo fallback data
        return WeatherResponse(
            location=location_name,
            latitude=lat,
            longitude=lon,
            temperature=28.5,
            humidity=65,
            rainfall=2.5,
            wind_speed=12.0,
            condition="Partly Cloudy with Light Showers",
            rain_probability=45,
            forecast=self._get_demo_forecast(),
            farming_advice="Moderate rainfall expected over the next 48 hours. Postpone chemical pesticide spraying and ensure adequate drainage in low-lying paddy fields.",
            is_demo_data=True
        )

    def _generate_farming_weather_advice(self, temp: float, humidity: int, has_rain: bool) -> str:
        if has_rain:
            return "Rainfall detected. Avoid fertilizer application or spraying pesticides today. Ensure proper drainage in standing crop fields."
        elif temp > 35:
            return "High temperature warning! Provide light evening irrigation for cotton and groundnut crops to mitigate heat stress."
        elif humidity > 80:
            return "High humidity conditions favor fungal spore multiplication. Inspect tomato and chilli leaves for early leaf spot symptoms."
        else:
            return "Favorable agricultural weather. Ideal for routine field operations, weeding, and balanced top-dressing."

    def _get_demo_forecast(self):
        return [
            DailyForecast(date="Today", temp_min=22.0, temp_max=30.0, condition="Light Rain", rain_probability=50),
            DailyForecast(date="Tomorrow", temp_min=21.5, temp_max=31.0, condition="Partly Cloudy", rain_probability=30),
            DailyForecast(date="Day 3", temp_min=23.0, temp_max=32.0, condition="Sunny", rain_probability=10),
            DailyForecast(date="Day 4", temp_min=22.5, temp_max=29.5, condition="Moderate Rain", rain_probability=70),
            DailyForecast(date="Day 5", temp_min=21.0, temp_max=30.5, condition="Clear", rain_probability=15),
        ]

weather_service = WeatherService()
