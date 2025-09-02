import CurrentWeather from "@/components/CurrentWeather";
import HourlyTemprature from "@/components/HourlyTemprature";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import SearchCity from "@/components/ui/searchCity";
import WeatherDetails from "@/components/WeatherDetails";
import WeatherForecast from "@/components/WeatherForecast";
import { useGeolocation } from "@/hooks/useGeolocation";
import {
  useForecastQuery,
  useReverseGeocodeQuery,
  useWeatherQuery,
} from "@/hooks/useWeather";
import { AlertTriangle, MapPin, RefreshCcw } from "lucide-react";
import React from "react";

function WeatherDashboard() {
  const { coordinates, error, getlocation, isLoading } = useGeolocation();

  const weatherQuery = useWeatherQuery(coordinates);
  const forecastQuery = useForecastQuery(coordinates);
  const locationQuery = useReverseGeocodeQuery(coordinates);

  // console.log(
  //   "reverse geocode location:",
  //   locationQuery.data,
  //   "weather:",
  //   weatherQuery.data,
  //   "forecast:",
  //   forecastQuery.data
  // );

  const handleRefresh = () => {
    getlocation();

    if (coordinates) {
      weatherQuery.refetch();
      forecastQuery.refetch();
      locationQuery.refetch();
    }
  };

  if (isLoading) {
    return (
      <div className="p-4">
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant={"destructive"}>
        <AlertTriangle className="size-4" />
        <AlertTitle>Location Fetch Error</AlertTitle>
        <AlertDescription>
          <span>{error}</span>
          <Button
            variant={"outline"}
            onClick={handleRefresh}
            className="flex items-center justify-center gap-2 text-red-500 underline hover:cursor-pointer"
          >
            Get Location
            <MapPin className="size-4" />
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (weatherQuery.error || forecastQuery.error || locationQuery.error) {
    return (
      <Alert variant={"destructive"}>
        <AlertTriangle className="size-4" />
        <AlertTitle>Error fetching weather data for the location</AlertTitle>
        <AlertDescription>
          <span>{error}</span>
          <Button
            variant={"outline"}
            onClick={handleRefresh}
            className="flex items-center justify-center gap-2 text-red-500 underline hover:cursor-pointer"
          >
            Retry
            <RefreshCcw className="size-4" />
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="absolute top-2 right-4 flex gap-2">
        <SearchCity />
        <Button
          className="z-10 rounded-full bg-black text-white"
          onClick={getlocation}
          variant={"outline"}
          size={"icon"}
          disabled={weatherQuery.isFetching || forecastQuery.isFetching}
        >
          <RefreshCcw
            className={`h-4 w-4 ${
              weatherQuery.isFetching ? "animate-spin" : ""
            }`}
          />
        </Button>
      </div>

      <div className="flex flex-col gap-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:h-[40vh]">
          <CurrentWeather
            data={forecastQuery.data}
            locationName={locationQuery.data?.[0]}
          />
          <HourlyTemprature data={forecastQuery?.data} />
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <WeatherDetails data={weatherQuery?.data} />
          <WeatherForecast data={forecastQuery?.data} />
        </div>
      </div>
    </div>
  );
}

export default WeatherDashboard;
