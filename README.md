# Weather App 🌤️

A modern, responsive weather application that allows users to get current weather information for any city using the OpenWeatherMap API.

## Features ✨

- **Real-time Weather Data**: Get current temperature, humidity, wind speed, and more
- **City Search**: Search for weather in any city worldwide
- **Recent Searches**: Quick access to previously searched cities
- **Current Location**: Get weather for your current location
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful, clean interface with smooth animations
- **Error Handling**: User-friendly error messages and loading states

## Live Demo 🚀

Open `index.html` in your web browser to see the app in action!

## Setup Instructions 📋

### 1. Get OpenWeatherMap API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to the API section
4. Copy your API key

### 2. Configure the API Key

1. Open `script.js`
2. Find the `CONFIG` object at the top
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key:

```javascript
const CONFIG = {
    API_KEY: 'your_actual_api_key_here', // Replace with your API key
    // ... rest of config
};
```

### 3. Run the Application

Simply open `index.html` in your web browser. No build process required!

## Project Structure 📁

```
weather-app/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality and API integration
└── README.md           # This file
```

## Technologies Used 🛠️

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks, pure JavaScript
- **OpenWeatherMap API**: Weather data source
- **Font Awesome**: Icons
- **Google Fonts**: Typography (Inter font family)

## API Configuration ⚙️

The app uses the OpenWeatherMap API with the following configuration:

- **Base URL**: `https://api.openweathermap.org/data/2.5/weather`
- **Units**: Metric (Celsius)
- **Language**: English
- **Rate Limit**: 1000 calls/day (free tier)

## Features Breakdown 🔍

### Search Functionality
- Type-ahead suggestions based on recent searches
- Enter key support for quick searching
- Input validation and error handling

### Weather Display
- Current temperature and "feels like" temperature
- Weather description and icon
- Detailed metrics: humidity, wind speed, pressure, visibility
- Min/max temperatures
- Dynamic background based on weather conditions

### Recent Searches
- Automatically saves last 5 searched cities
- Click to quickly search again
- Stored in browser's localStorage

### Current Location
- GPS-based location detection
- One-click weather for current location
- Permission handling and error messages

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Error Handling 🚨

The app handles various error scenarios:

- **Invalid API Key**: Clear error message with instructions
- **City Not Found**: User-friendly message with suggestions
- **Network Errors**: Retry prompts and fallback messages
- **Location Denied**: Graceful fallback to manual search
- **API Rate Limits**: Informative error messages

## Customization 🎨

### Changing Units
To switch from Celsius to Fahrenheit, modify the `UNITS` in the config:

```javascript
const CONFIG = {
    UNITS: 'imperial', // Change from 'metric' to 'imperial'
    // ... rest of config
};
```

### Adding More Weather Details
Extend the `displayWeather` function to show additional data from the API response.

### Styling Modifications
All styles are in `styles.css` with CSS custom properties for easy theming.

## API Response Example 📊

The OpenWeatherMap API returns data in this format:

```json
{
    "name": "London",
    "sys": { "country": "GB" },
    "main": {
        "temp": 15.5,
        "feels_like": 14.2,
        "humidity": 78,
        "pressure": 1013
    },
    "weather": [{
        "main": "Clouds",
        "description": "overcast clouds",
        "icon": "04d"
    }],
    "wind": {
        "speed": 3.2,
        "deg": 230
    },
    "visibility": 10000
}
```

## Troubleshooting 🔧

### Common Issues

1. **"API key not configured" error**
   - Make sure you've replaced the placeholder API key in `script.js`

2. **"City not found" error**
   - Check spelling of city name
   - Try different city names
   - Some cities might not be in the database

3. **Location not working**
   - Ensure location permissions are granted
   - Check if HTTPS is required (some browsers require it)

4. **Styling issues**
   - Clear browser cache
   - Check if CSS file is loading properly

## Future Enhancements 🚀

Potential features for future versions:

- 5-day weather forecast
- Weather maps and radar
- Weather alerts and notifications
- Multiple city comparison
- Weather history and trends
- Dark/light theme toggle
- Weather widgets
- Offline functionality with service workers

## License 📄

This project is open source and available under the MIT License.

## Contributing 🤝

Feel free to submit issues, feature requests, or pull requests to improve the app!

---

**Made with ❤️ using HTML, CSS, and JavaScript**
