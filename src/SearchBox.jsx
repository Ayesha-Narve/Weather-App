import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';


export default function SearchBox({ updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "b69386a4bf473e52d49fa19fc01c8f47";

    let getWeatherInfo = async () => { 
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let data = await response.json();
        console.log(data);
        let result = {
            city: city,
            temp: data.main.temp,
            tempMin: data.main.temp_min,
            tempMax: data.main.temp_max,
            humidity: data.main.humidity,
            feelsLike: data.main.feels_like,
            weather: data.weather[0].description,
        };
   
        console.log("Weather Info: ", result);
        return result;
        } catch (err) {
            throw err;
        }
        
    };
let handleChange= (evt)=>{
    setCity(evt.target.value);;
};


let handleSubmit= async (evt)=>{
    try{
        evt.preventDefault();
    console.log("Form submitted with city: ", city);
    setCity("");
    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);
    // getWeatherInfo();
    } catch(err){
        setError(True);
    }
    
}

    return (
        <div className="SearchBox">
            <h3>Search for the weather!</h3>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
                <br /><br />
                <Button variant="contained" type='submit' >Search</Button>
                {error && <p style={{color: "red"}}>Error fetching weather info. Please try again.</p>  }
            </form>
        </div>
    );
}
