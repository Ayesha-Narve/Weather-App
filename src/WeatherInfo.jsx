import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import {useState} from "react";

export default function WeatherInfo() {
    const [weatherInfo, setWeatherinfo] = useState({
        city: "Delhi",
        feelsLike: 27,
        temp: 25,
        tempMin: 20,
        tempMax: 30,
        humidity: 78,   
        weather: "partly cloudy",
    });

    let updateInfo = (result) => {
        setWeatherinfo(result);
    }

    return (
        <div style={{ textAlign: "center"}}>
            <h2>Weather App By Ayesha</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}