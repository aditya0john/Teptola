import { forecastData, Geocode } from "@/api/types";
import { ArrowDown, ArrowUp, Droplets, Gauge, Wind } from "lucide-react";

interface CurrentWeatherProps {
  data: forecastData;
  locationName?: Geocode;
}

function CurrentWeather({ data, locationName }: CurrentWeatherProps) {
  if (!data || !data.list || data.list.length === 0) {
    return (
      <div className="text-center text-white bg-[#fcf5e5]/[0.1] p-4 rounded-lg">
        No weather data available
      </div>
    );
  }

  function getCurrentForecastSlot(list: forecastData["list"]) {
    const now = new Date();

    let closestEntry = list[0];
    let smallestDiff = Math.abs(
      new Date(list[0].dt * 1000).getTime() - now.getTime()
    );

    for (const entry of list) {
      const entryTime = new Date(entry.dt * 1000); // convert to local Date
      const diff = Math.abs(entryTime.getTime() - now.getTime());

      if (diff < smallestDiff) {
        closestEntry = entry;
        smallestDiff = diff;
      }
    }

    console.log("CLOSEST", closestEntry);
    return closestEntry;
  }

  console.log(data.list);

  const current = getCurrentForecastSlot(data.list);

  console.log(current.dt_txt);

  const {
    main: { temp, feels_like, humidity, temp_min, temp_max, pressure },
    wind: { speed: windSpeed },
  } = current;

  const formatTemp = (t: number) => `${Math.round(t)}°C`;

  return (
    <div className="relative bg-[#190d05]/[0.2] hover:bg-[#190d05]/[0.3] border-b border-r backdrop-blur-xl p-4 rounded-lg hover:shadow shadow-white transition duration-300 flex items-center justify-between gap-2 overflow-hidden">
      <div className="flex flex-col gap-2 justify-between">
        <div className="flex flex-col">
          <span className="text-2xl md:text-4xl text-white font-bold">
            {locationName?.name},{" "}
            {locationName?.state && (
              <span className="text-muted text-sm font-medium md:text-xl">
                {locationName.state} {locationName.country}
              </span>
            )}
          </span>

          <span
            className={`font-extrabold text-7xl md:text-9xl ${
              temp > 30 ? "text-red-500" : "text-blue-400"
            }`}
          >
            {formatTemp(temp)}
          </span>
        </div>

        <div className="flex flex-col">
          <span className="flex gap-2 font-medium text-xl text-muted tracking-wider">
            <p>Feels Like -</p>
            <p>{formatTemp(feels_like)}</p>
          </span>

          <div className="flex gap-2 tracking-tighter">
            <span className="flex items-center gap-2 font-bold text-blue-300">
              <ArrowDown className="size-3" />
              <p>{formatTemp(temp_min)}</p>
            </span>
            <span className="flex items-center gap-2 font-bold text-red-400">
              <ArrowUp className="size-3" />
              <p>{formatTemp(temp_max)}</p>
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-4 h-full">
        <hr className="border border-white/[0.4] h-full" />

        <div className="flex flex-col justify-center gap-6">
          <div className="text-blue-300 flex items-center gap-4">
            <Droplets className="size-6" />
            <span>
              <p className="text-muted text-sm md:text-lg">{humidity}%</p>
            </span>
          </div>

          <div className="text-neutral-200 flex items-center gap-4">
            <Wind className="size-6" />
            <span>
              <p className="text-muted text-sm md:text-lg">{windSpeed} m/s</p>
            </span>
          </div>

          <div className="text-purple-400 flex items-center gap-4">
            <Gauge className="size-6" />
            <span>
              <p className="text-muted text-sm md:text-lg">{pressure} hPa</p>
            </span>
          </div>
        </div>
      </div>

      <span className="text-xs md:text-lg font-bold text-yellow-400 absolute md:flex left-4 top-1">
        {new Date(current.dt * 1000).toLocaleString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          weekday: "short",
        })}
      </span>
    </div>
  );
}

export default CurrentWeather;
