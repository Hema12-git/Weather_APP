/**
 * Weather App - JavaScript for API Integration and Dynamic Updates
 */

// Configuration
const CONFIG = {
    API_KEY: '4279523a15d5d6a7721fb7dcad100a85', // Replace with your OpenWeatherMap API key
    API_BASE_URL: 'https://api.openweathermap.org/data/2.5/weather',
    UNITS: 'metric', // metric, imperial, or kelvin
    LANG: 'en',
    MAX_RECENT_SEARCHES: 5
};

// Global variables
let recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
let currentWeather = null;

// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const searchSuggestions = document.getElementById('searchSuggestions');
const loadingSpinner = document.getElementById('loadingSpinner');
const weatherSection = document.getElementById('weatherSection');
const weatherCard = document.getElementById('weatherCard');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const recentSearchesSection = document.getElementById('recentSearches');
const recentList = document.getElementById('recentList');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application
 */
function initializeApp() {
    // Set up event listeners
    setupEventListeners();
    
    // Load recent searches
    loadRecentSearches();
    
    // Check for API key
    if (CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key to the script.js file');
    }
    
    // Focus on input
    cityInput.focus();
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
    // Search button click
    searchBtn.addEventListener('click', handleSearch);
    
    // Enter key in input
    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Input change for suggestions
    cityInput.addEventListener('input', handleInputChange);
    
    // Click outside to close suggestions
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-container')) {
            hideSuggestions();
        }
    });
}

/**
 * Handle search button click or Enter key
 */
async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    if (CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
        showError('API key not configured. Please add your OpenWeatherMap API key.');
        return;
    }
    
    await fetchWeatherData(city);
}

/**
 * Handle input change for suggestions
 */
function handleInputChange() {
    const query = cityInput.value.trim();
    
    if (query.length < 2) {
        hideSuggestions();
        return;
    }
    
    // Show recent searches as suggestions
    const filteredRecent = recentSearches.filter(search => 
        search.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filteredRecent.length > 0) {
        showSuggestions(filteredRecent);
    } else {
        hideSuggestions();
    }
}

/**
 * Show search suggestions
 */
function showSuggestions(suggestions) {
    searchSuggestions.innerHTML = '';
    
    suggestions.slice(0, 5).forEach(suggestion => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.textContent = suggestion;
        item.addEventListener('click', function() {
            cityInput.value = suggestion;
            hideSuggestions();
            handleSearch();
        });
        searchSuggestions.appendChild(item);
    });
    
    searchSuggestions.style.display = 'block';
}

/**
 * Hide search suggestions
 */
function hideSuggestions() {
    searchSuggestions.style.display = 'none';
}

/**
 * Fetch weather data from API
 */
async function fetchWeatherData(city) {
    try {
        showLoading(true);
        hideError();
        
        const url = `${CONFIG.API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}&lang=${CONFIG.LANG}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
            } else {
                throw new Error(`API Error: ${response.status} - ${response.statusText}`);
            }
        }
        
        const data = await response.json();
        currentWeather = data;
        
        displayWeather(data);
        addToRecentSearches(city);
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

/**
 * Display weather data
 */
function displayWeather(data) {
    const weatherCard = document.getElementById('weatherCard');
    
    // Determine weather type for styling
    const weatherType = getWeatherType(data.weather[0].main);
    weatherCard.className = `weather-card ${weatherType}`;
    
    // Format data
    const temperature = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const humidity = data.main.humidity;
    const pressure = data.main.pressure;
    const windSpeed = data.wind.speed;
    const windDirection = data.wind.deg;
    const visibility = data.visibility / 1000; // Convert to km
    const uvIndex = data.uvi || 'N/A';
    
    // Get weather icon
    const weatherIcon = getWeatherIcon(data.weather[0].icon);
    
    // Format date
    const date = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Create weather card HTML
    weatherCard.innerHTML = `
        <div class="weather-header">
            <div class="weather-location">
                <div class="weather-city">${data.name}</div>
                <div class="weather-country">${data.sys.country}</div>
            </div>
            <div class="weather-date">${date}</div>
        </div>
        
        <div class="weather-main">
            <div class="weather-temp">
                <div class="weather-icon">${weatherIcon}</div>
                <div class="weather-temperature">${temperature}°C</div>
                <div class="weather-description">${data.weather[0].description}</div>
                <div class="weather-feels-like">Feels like ${feelsLike}°C</div>
            </div>
        </div>
        
        <div class="weather-details">
            <div class="weather-detail">
                <div class="weather-detail-icon">💧</div>
                <div class="weather-detail-label">Humidity</div>
                <div class="weather-detail-value">${humidity}%</div>
            </div>
            
            <div class="weather-detail">
                <div class="weather-detail-icon">🌬️</div>
                <div class="weather-detail-label">Wind Speed</div>
                <div class="weather-detail-value">${windSpeed} m/s</div>
            </div>
            
            <div class="weather-detail">
                <div class="weather-detail-icon">📊</div>
                <div class="weather-detail-label">Pressure</div>
                <div class="weather-detail-value">${pressure} hPa</div>
            </div>
            
            <div class="weather-detail">
                <div class="weather-detail-icon">👁️</div>
                <div class="weather-detail-label">Visibility</div>
                <div class="weather-detail-value">${visibility} km</div>
            </div>
            
            <div class="weather-detail">
                <div class="weather-detail-icon">🌡️</div>
                <div class="weather-detail-label">Min Temp</div>
                <div class="weather-detail-value">${Math.round(data.main.temp_min)}°C</div>
            </div>
            
            <div class="weather-detail">
                <div class="weather-detail-icon">🌡️</div>
                <div class="weather-detail-label">Max Temp</div>
                <div class="weather-detail-value">${Math.round(data.main.temp_max)}°C</div>
            </div>
        </div>
    `;
    
    // Show weather section with animation
    weatherSection.style.display = 'block';
    weatherCard.classList.add('show');
    
    // Scroll to weather section
    weatherSection.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Get weather type for styling
 */
function getWeatherType(weatherMain) {
    const weatherTypes = {
        'Clear': 'sunny',
        'Clouds': 'cloudy',
        'Rain': 'rainy',
        'Drizzle': 'rainy',
        'Thunderstorm': 'rainy',
        'Snow': 'snowy',
        'Mist': 'cloudy',
        'Fog': 'cloudy',
        'Haze': 'cloudy'
    };
    
    return weatherTypes[weatherMain] || 'cloudy';
}

/**
 * Get weather icon based on OpenWeatherMap icon code
 */
function getWeatherIcon(iconCode) {
    const iconMap = {
        '01d': '☀️', // clear sky day
        '01n': '🌙', // clear sky night
        '02d': '⛅', // few clouds day
        '02n': '☁️', // few clouds night
        '03d': '☁️', // scattered clouds
        '03n': '☁️', // scattered clouds
        '04d': '☁️', // broken clouds
        '04n': '☁️', // broken clouds
        '09d': '🌧️', // shower rain
        '09n': '🌧️', // shower rain
        '10d': '🌦️', // rain day
        '10n': '🌧️', // rain night
        '11d': '⛈️', // thunderstorm
        '11n': '⛈️', // thunderstorm
        '13d': '❄️', // snow
        '13n': '❄️', // snow
        '50d': '🌫️', // mist
        '50n': '🌫️'  // mist
    };
    
    return iconMap[iconCode] || '☁️';
}

/**
 * Add city to recent searches
 */
function addToRecentSearches(city) {
    // Remove if already exists
    recentSearches = recentSearches.filter(search => 
        search.toLowerCase() !== city.toLowerCase()
    );
    
    // Add to beginning
    recentSearches.unshift(city);
    
    // Keep only max number of recent searches
    recentSearches = recentSearches.slice(0, CONFIG.MAX_RECENT_SEARCHES);
    
    // Save to localStorage
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
    
    // Update UI
    loadRecentSearches();
}

/**
 * Load recent searches from localStorage
 */
function loadRecentSearches() {
    if (recentSearches.length === 0) {
        recentSearchesSection.style.display = 'none';
        return;
    }
    
    recentSearchesSection.style.display = 'block';
    recentList.innerHTML = '';
    
    recentSearches.forEach(city => {
        const item = document.createElement('div');
        item.className = 'recent-item';
        item.textContent = city;
        item.addEventListener('click', function() {
            cityInput.value = city;
            handleSearch();
        });
        recentList.appendChild(item);
    });
}

/**
 * Show loading spinner
 */
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.add('active');
        searchBtn.disabled = true;
        searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    } else {
        loadingSpinner.classList.remove('active');
        searchBtn.disabled = false;
        searchBtn.innerHTML = '<i class="fas fa-search"></i> Search';
    }
}

/**
 * Show error message
 */
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.classList.remove('show');
}

/**
 * Get user's current location and fetch weather
 */
function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by this browser');
        return;
    }
    
    showLoading(true);
    hideError();
    
    navigator.geolocation.getCurrentPosition(
        async function(position) {
            try {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                const url = `${CONFIG.API_BASE_URL}?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}&lang=${CONFIG.LANG}`;
                
                const response = await fetch(url);
                
                if (!response.ok) {
                    throw new Error(`API Error: ${response.status}`);
                }
                
                const data = await response.json();
                currentWeather = data;
                
                displayWeather(data);
                addToRecentSearches(data.name);
                
            } catch (error) {
                console.error('Error fetching location weather:', error);
                showError('Error fetching weather for your location');
            } finally {
                showLoading(false);
            }
        },
        function(error) {
            showLoading(false);
            let errorMessage = 'Error getting your location: ';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage += 'Location access denied by user';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage += 'Location information unavailable';
                    break;
                case error.TIMEOUT:
                    errorMessage += 'Location request timed out';
                    break;
                default:
                    errorMessage += 'Unknown error occurred';
                    break;
            }
            
            showError(errorMessage);
        }
    );
}

// Add current location button functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add current location button to search container
    const searchContainer = document.querySelector('.search-container');
    const locationBtn = document.createElement('button');
    locationBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
    locationBtn.className = 'location-btn';
    locationBtn.title = 'Get weather for current location';
    locationBtn.addEventListener('click', getCurrentLocationWeather);
    
    // Add some basic styling for the location button
    locationBtn.style.cssText = `
        background: var(--accent-color);
        color: white;
        border: none;
        padding: 1rem;
        border-radius: var(--border-radius);
        cursor: pointer;
        transition: var(--transition);
        font-size: 1rem;
    `;
    
    locationBtn.addEventListener('mouseenter', function() {
        this.style.background = '#e67e22';
        this.style.transform = 'translateY(-1px)';
    });
    
    locationBtn.addEventListener('mouseleave', function() {
        this.style.background = 'var(--accent-color)';
        this.style.transform = 'translateY(0)';
    });
    
    // Insert location button before the input group
    searchContainer.insertBefore(locationBtn, searchContainer.firstChild);
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        fetchWeatherData,
        getWeatherType,
        getWeatherIcon,
        addToRecentSearches
    };
}
