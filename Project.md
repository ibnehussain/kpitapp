## Weather Dashboard Project Description

Weather Dashboard is a full-stack web application that helps users quickly check city-based weather conditions through a clean and responsive interface. The project uses a separate frontend built with HTML, CSS, and JavaScript, and a Python Flask backend that exposes JSON APIs.

In version 1, the app supports city search, current weather display, a 5-day forecast view, and persistent favorite cities saved in SQLite. The backend starts with a normalized mock weather provider to speed up development, testing, and UI integration, while keeping the architecture ready for a future switch to live providers such as Open-Meteo or OpenWeatherMap.

### Core Objectives

- Deliver a simple, fast weather experience for everyday users.
- Keep frontend and backend loosely coupled through API-first design.
- Ensure reproducible local setup and maintainable project structure.
- Make future provider integration and feature expansion straightforward.

### Planned Features

- Search weather by city name.
- View current weather (temperature, condition, humidity, wind).
- View a 5-day weather forecast.
- Add and remove favorite cities.
- Preserve favorites with SQLite persistence.
- Show clear loading, empty, and error states.

### Technical Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python, Flask
- Database: SQLite
- API Style: REST-like JSON endpoints

### Why This Architecture

The project uses a separate frontend and backend to keep responsibilities clear. The frontend focuses on user interaction and rendering, while the backend handles validation, data shaping, and persistence. This separation makes it easier to test, scale, and replace components independently.

### Future Expansion

- Integrate a real weather data provider.
- Add hourly forecast and geolocation.
- Add authentication for user-specific favorites.
- Introduce charts and analytics views.
