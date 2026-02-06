import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';

export default function InfoBox({ info}) {

    const INIT_URL = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070";


    return (
        <div className="InfoBox">
            <h1>WeatherInfo - {info.weather}</h1>
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <p>Temprature = {info.temp} °C</p>
         <p>Humidity = {info.humidity}</p>
            <p>Min Temprature = {info.tempMin} °C</p>
            <p>Max Temprature = {info.tempMax} °C</p>
            <p>The Weather can be described as {info.weather} and Feels Like = {info.feelsLike} °C</p>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
        </div>
    );
}