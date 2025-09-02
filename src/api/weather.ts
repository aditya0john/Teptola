import axios from "axios";
import { API_CONFIG } from "./config";
import { Coordinates, forecastData, Geocode, weatherData } from "./types";

class WeatherAPI {
  private createURL(endpoint: string, params: Record<string, string | number>) {
    const searchParams = new URLSearchParams({
      appid: API_CONFIG.API_KEY,
      ...params,
    });
    
    return `${endpoint}?${searchParams.toString()}`;
  }

  private async fetchURL<T>(url: string): Promise<T> {
    try {
      const response = await axios.get(url);
      if (response.status === 200) return response.data as T;
      
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  }

  async getCurrentWeather(coordinates: Coordinates): Promise<weatherData> {
    const url = this.createURL(`${API_CONFIG.BASE_URL}/weather`, {
      lat: coordinates.lat.toString(),
      lon: coordinates.lon.toString(),
      units: API_CONFIG.DEFAULT_PARAMS.units,
    });

    return this.fetchURL<weatherData>(url);
  }

  async getForecast(coordinates: Coordinates): Promise<forecastData> {
    const url = this.createURL(`${API_CONFIG.BASE_URL}/forecast`, {
      lat: coordinates.lat.toString(),
      lon: coordinates.lon.toString(),
      units: API_CONFIG.DEFAULT_PARAMS.units,
    });

    return this.fetchURL<forecastData>(url);
  }

  async reverseGeocode(coordinates: Coordinates): Promise<Geocode[]> {
    const url = this.createURL(`${API_CONFIG.GEO}/reverse`, {
      lat: coordinates.lat.toString(),
      lon: coordinates.lon.toString(),
      limit: 1,
    });

    return this.fetchURL<Geocode[]>(url);
  }

  async searchLocation(query: string): Promise<Geocode[]> {
    const url = this.createURL(`${API_CONFIG.GEO}/direct`, {
      q: query,
      limit: 5,
    });

    return this.fetchURL<Geocode[]>(url);
  }
}

export const weatherAPI = new WeatherAPI();
