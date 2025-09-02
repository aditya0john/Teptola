"use client";
import { Clock, Loader, Search, XCircle } from "lucide-react";
import { Button } from "./button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "./command";
import React, { useState } from "react";
import { useSearchLocationQuery } from "@/hooks/useWeather";
import { useRouter } from "next/navigation";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import { format } from "date-fns";

function SearchCity() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const { data: locations, isLoading } = useSearchLocationQuery(query);
  const { history, clearHistory, addToHistory } = useSearchHistory();
  // console.log(locations);

  const handleSelect = (cityData: string) => {
    const [lat, lon, name, country] = cityData.split("|");

    addToHistory.mutate({
      query,
      name,
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      country,
    });
    setOpen(false);
    router.push(`/city/${name}?lat=${lat}&lon=${lon}`);
  };

  return (
    <>
      <Button
        variant={"outline"}
        onClick={() => setOpen(true)}
        className="text-muted bg-black"
      >
        <Search className="size-4" />
        Search Cities......
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="enter city name"
          value={query}
          onValueChange={setQuery}
        />

        <CommandList>
          {query.length > 2 && !isLoading && (
            <CommandEmpty>No cities Found</CommandEmpty>
          )}
          <CommandGroup heading="Favourites">
            <CommandItem>Search Icon</CommandItem>
          </CommandGroup>

          {history.length > 0 && (
            <>
              <CommandSeparator />

              <CommandGroup heading="Recent searches">
                <div className="flex justify-end">
                  <Button
                    variant={"ghost"}
                    size={"sm"}
                    onClick={() => clearHistory.mutate()}
                    className="flex items-center justify-center"
                  >
                    <XCircle className="size-4" />
                    clear
                  </Button>
                </div>
                {history.map((item) => (
                  <CommandItem
                  
                    key={`${item.lat}-${item.lon}`}
                    value={`${item.lat}|${item.lon}|${item.name}|${item.country}`}
                    onSelect={handleSelect}
                    className="flex gap-4"
                  >
                    <Clock className="size-4 text-muted" />
                    <span className="flex gap-1">
                      {item.name},
                      <p className="text-muted-foreground">
                        {item.state && <span> {item.state}</span>},{" "}
                        {item.country}
                      </p>
                    </span>
                    <span className="ml-auto text-xs">
                      {format(item.searchedAt, "MMM d h:mm a")}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          <CommandSeparator />

          {locations && locations?.length > 0 && (
            <CommandGroup heading="Suggestions">
              {isLoading && (
                <div className="flex items-center p-4">
                  <Loader className="size-4 animate-spin" />
                </div>
              )}
              {locations.map((loc) => (
                <CommandItem
                  key={`${loc.lat}-${loc.lon}`}
                  value={`${loc.lat}|${loc.lon}|${loc.name}|${loc.country}`}
                  onSelect={handleSelect}
                  className="flex gap-4"
                >
                  <Search className="size-4" />
                  <span className="flex gap-1">
                    {loc.name},
                    <p className="text-muted-foreground">
                      {loc.state && <span> {loc.state}</span>}, {loc.country}
                    </p>
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}

export default SearchCity;
