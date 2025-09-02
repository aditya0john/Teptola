import { forecastData } from "@/api/types";
import { format } from "date-fns";
import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import React from "react";

interface WeatherForecastProps {
  data: forecastData;
}

interface DailyForecast {
  date: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  wind: number;
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  };
}

function WeatherForecast({ data }: WeatherForecastProps) {
  if (!data) {
    return (
      <div className="text-center text-white bg-[#fcf5e5]/[0.1] p-4 rounded-lg">
        No Forecast data available
      </div>
    );
  }

  console.log(data);
  
  const forecastData = data.list.reduce((acc, forecast) => {
    const date = format(new Date(forecast.dt * 1000), "yyyy-MM-dd");

    if (!acc[date]) {
      acc[date] = {
        temp_min: forecast.main.temp_min,
        temp_max: forecast.main.temp_max,
        humidity: forecast.main.humidity,
        wind: forecast.wind.speed,
        weather: forecast.weather[0],
        date: forecast.dt,
      };
    } else {
      acc[date].temp_min = Math.min(acc[date].temp_min, forecast.main.temp_min);
      acc[date].temp_max = Math.max(acc[date].temp_max, forecast.main.temp_max);
    }
    return acc;
  }, {} as Record<string, DailyForecast>);

  const FiveDayForecast = Object.values(forecastData).slice(0, 6);

  return (
    <div className="md:w-[80vw] bg-[#190d05]/[0.1] hover:bg-[#190d05]/[0.3] p-4 rounded-lg hover:shadow shadow-white transition duration-300  gap-2 overflow-hidden">
      <div className="text-white capitalize text-2xl font-semibold">
        Weather Forecast
      </div>

      <div className="max-h-[50vh] p-2 overflow-y-scroll flex flex-col gap-6">
        {FiveDayForecast.map((data, i) => (
          <div
            key={i}
            className="grid grid-cols-3 px-2"
          >
            <div>
              <p className="text-white font-semibold text-sm md:text-xl">
                {format(new Date(data.date * 1000), "EEE, MMM d")}
              </p>
              <p className="text-muted/[0.6] text-sm md:text-md capitalize">
                {data.weather.description}
              </p>
            </div>

            <div className="flex gap-1 tracking-tighter">
              <span className="flex items-center md:gap-2 font-medium text-blue-300">
                <ArrowDown className="size-3" />
                <p className="text-sm md:text-md">{data.temp_min}</p>
              </span>
              <span className="flex items-center md:gap-2 font-medium text-red-300">
                <ArrowUp className="size-3" />
                <p className="text-sm md:text-md">{data.temp_max}</p>
              </span>
            </div>

            <div className="flex gap-1 justify-center">
              <div className="text-blue-300 flex items-center md:gap-2">
                <Droplets className="size-4" />
                <span>
                  <p className="text-muted text-sm md:text-lg">
                    {data.humidity}%
                  </p>
                </span>
              </div>

              <div className="text-neutral-200 flex items-center md:gap-2">
                <Wind className="size-4" />
                <span>
                  <p className="text-muted text-sm md:text-lg">
                    {data.wind}m/s
                  </p>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherForecast;
