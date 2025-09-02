"use client";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { useParams, useSearchParams } from "next/navigation";

import Layout from "@/components/ui/layout";
import LoadingSkeleton from "@/components/LoadingSkeleton";

import { useForecastQuery, useWeatherQuery } from "@/hooks/useWeather";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import CurrentWeather from "@/components/CurrentWeather";
import HourlyTemprature from "@/components/HourlyTemprature";
import WeatherDetails from "@/components/WeatherDetails";
import WeatherForecast from "@/components/WeatherForecast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function CityPage() {
  const searchParams = useSearchParams();
  const params = useParams();
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 mins
        refetchOnWindowFocus: false, // Disable refetching on window focus
        retry: false, // Retry failed requests once
      },
    },
  });

  const lat = parseFloat(searchParams.get("lat") || "0");
  const lon = parseFloat(searchParams.get("lon") || "0");

  const coordinates = { lat, lon };

  const weatherQuery = useWeatherQuery(coordinates);
  const forecastQuery = useForecastQuery(coordinates);

  if (weatherQuery.error || forecastQuery.error) {
    return (
      <Alert variant={"destructive"}>
        <AlertTriangle className="size-4" />
        <AlertTitle>Error fetching weather data for the location</AlertTitle>
      </Alert>
    );
  }

  if (!weatherQuery.data || forecastQuery.data || !params?.citynName) {
    return <LoadingSkeleton />;
  }

  return (
      <QueryClientProvider client={queryClient}>
    <Layout>
      {" "}
      <div className="flex flex-col items-center justify-center p-4">
        <div className="absolute top-2 right-4 flex gap-2">
          
          <Button
            className="z-10 rounded-full bg-black text-white"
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
    </Layout>
    </QueryClientProvider>
  );
}

export default CityPage;
