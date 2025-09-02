export interface Coordinates {
  lat: number;
  lon: number;
}

export interface weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface weatherData {
  coord: {
    lon: number;
    lat: number;
  };
  weather: weather[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  name: string;
  dt: number;
}

export interface forecastData {
  list: Array<{
    dt: number;
    main: weatherData["main"];
    weather: weatherData["weather"];
    wind: weatherData["wind"];
    dt_txt: string;
  }>;
  city: {
    name: string;
    country: string;
    sunrise: number;
    sunset: number;
  };
}

export interface Geocode {
  name: string;
  localName: Record<string, string>;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}
