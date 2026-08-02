import React from 'react'

function WeatherDashboard() {
    return (
        <div className="w-[450px] flex flex-col gap-3 bg-slate-300/40 backdrop-blur-2xl shadow-2xl p-8 rounded-lg">
            <p className="font-bold text-4xl text-center m-0 p-0">Delhi</p>
            <p className="text-center text-2xl m-0 p-0">Clouds</p>
            <p className="text-center text-xl m-0 p-0">27~34℃ Feels like 40℃</p>
            <p className="text-center text-5xl font-extrabold m-0 p-0">31℃</p>
            <p className="text-center text-xl m-0 p-0">Humidity 74% | Wind Speed 10km/h</p>
        </div>
    )
}

export default WeatherDashboard