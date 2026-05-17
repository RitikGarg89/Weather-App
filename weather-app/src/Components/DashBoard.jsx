import React from 'react'
import './DashBoard.css'

function DashBoard({ weather }) {
    if (!weather) return null;

    const {
        temp,
        feels_like,
        temp_min,
        temp_max,
        pressure,
        humidity,
        sea_level,
        grnd_level
    } = { ...weather.main };

    return (
        <div className="dashboard-container">
            <div className="weather-card">
                <div className="main-temp">
                    <h1 className="temp">{Math.round(temp)}°C</h1>
                    <p className="feels-like">Feels like {Math.round(feels_like)}°C</p>
                </div>

                <div className="details-grid">
                    <div className="detail-item">
                        <span className="label">Min Temp</span>
                        <span className="value">{Math.round(temp_min)}°C</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Max Temp</span>
                        <span className="value">{Math.round(temp_max)}°C</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Humidity</span>
                        <span className="value">{humidity}%</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Pressure</span>
                        <span className="value">{pressure} hPa</span>
                    </div>
                    {sea_level && (
                        <div className="detail-item">
                            <span className="label">Sea Level</span>
                            <span className="value">{sea_level} hPa</span>
                        </div>
                    )}
                    {grnd_level && (
                        <div className="detail-item">
                            <span className="label">Grnd Level</span>
                            <span className="value">{grnd_level} hPa</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DashBoard