## Plan: Weather Dashboard (HTML/CSS/JS + Python)

Build a weather dashboard with a standalone HTML/CSS/JavaScript frontend and a Python Flask backend API. V1 will use mock weather data first, support city search, current weather, 5-day forecast, and persist favorite cities in SQLite. This approach ensures rapid delivery now and a clean swap to a real provider later.

**Steps**
1. Phase 1 - Foundation and structure (blocks all later phases)
2. Keep backend in Python Flask and establish app factory, config loading, and JSON response conventions.
3. Create separate frontend structure (HTML/CSS/JS) with page shell, components, and API client module.
4. Define environment/config files and dependency manifests for reproducible local setup.
5. Remove unrelated logic from the current backend entry file to keep scope clean.
6. Phase 2 - Backend weather and favorites APIs (depends on Phase 1)
7. Implement SQLite models/tables for favorite cities (id, city_name, country_code optional, created_at).
8. Implement mock weather service layer returning normalized current and 5-day forecast payloads.
9. Implement API routes:
10. GET /api/weather/current?city=...
11. GET /api/weather/forecast?city=...
12. GET /api/favorites
13. POST /api/favorites
14. DELETE /api/favorites/<id>
15. Add input validation, standardized error schema, and not-found handling.
16. Phase 3 - Frontend dashboard UX (depends on Phase 2 for full integration)
17. Build dashboard UI sections: search bar, current conditions panel, 5-day forecast grid, favorites list.
18. Implement JS fetch flows for search and rendering current/forecast data.
19. Implement favorites interactions (add/remove/select city) backed by backend APIs.
20. Add loading, empty, and error states for robust UX.
21. Implement custom responsive CSS visual system with clear color tokens and mobile-first layout.
22. Phase 4 - Quality and extensibility (depends on Phases 2-3)
23. Add unit tests for weather service normalization and favorites data operations.
24. Add API tests for weather/favorites routes including invalid city and missing parameter cases.
25. Prepare provider abstraction so mock source can be swapped to OpenWeatherMap/WeatherAPI without frontend changes.
26. Phase 5 - Verification and documentation
27. Verify end-to-end: search city, view current weather, view 5-day forecast, add/remove favorites, re-load persistence.
28. Document setup, run commands, API contract, and provider-swap instructions.

**Relevant files**
- c:/co-pilot/kpitapp/app.py - Backend entrypoint refactor (Flask bootstrap only).
- c:/co-pilot/kpitapp/backend/__init__.py - App factory and extension wiring.
- c:/co-pilot/kpitapp/backend/config.py - Runtime configuration and SQLite path.
- c:/co-pilot/kpitapp/backend/models/favorite_city.py - Favorites persistence model.
- c:/co-pilot/kpitapp/backend/services/weather_service.py - Mock weather provider and normalization contract.
- c:/co-pilot/kpitapp/backend/routes/weather_api.py - Current and forecast endpoints.
- c:/co-pilot/kpitapp/backend/routes/favorites_api.py - Favorites CRUD endpoints.
- c:/co-pilot/kpitapp/frontend/index.html - Weather dashboard page shell.
- c:/co-pilot/kpitapp/frontend/assets/css/style.css - Custom responsive UI styling.
- c:/co-pilot/kpitapp/frontend/assets/js/api.js - Backend API client calls.
- c:/co-pilot/kpitapp/frontend/assets/js/main.js - Search, render, and favorites UI logic.
- c:/co-pilot/kpitapp/requirements.txt - Python dependencies.
- c:/co-pilot/kpitapp/tests/test_weather_api.py - API behavior tests.
- c:/co-pilot/kpitapp/tests/test_favorites_api.py - Favorites API tests.
- c:/co-pilot/kpitapp/README.md - Setup and usage guide.

**Verification**
1. Startup verification: backend runs without errors and frontend loads assets correctly.
2. API verification: all weather/favorites endpoints return expected status codes and JSON schema.
3. Functional verification: city search updates dashboard, 5-day forecast renders correctly, favorites persist after restart.
4. Robustness verification: invalid/empty city input, unknown city, and backend errors show user-friendly UI states.
5. Test verification: unit/API tests pass for primary and edge cases.

**Decisions**
- Included: Separate frontend (HTML/CSS/JS), Flask backend, mock weather data first, current weather, 5-day forecast, city search, SQLite favorites.
- Excluded from v1: Browser geolocation, hourly forecast, real external weather API integration, authentication.
- Integration contract: Frontend talks only to normalized backend APIs to preserve provider independence.

**Further Considerations**
1. Mock dataset strategy recommendation: Option A deterministic canned city set (recommended for stable tests), Option B pseudo-random generated values.
2. Favorites uniqueness rule recommendation: Option A unique city_name (recommended), Option B allow duplicates with timestamps.
3. Provider swap path recommendation: Option A feature flag in weather service (recommended), Option B separate provider classes with runtime selector.