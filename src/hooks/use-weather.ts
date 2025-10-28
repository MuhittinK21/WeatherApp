import type { Coordinates } from "../api/types";
import { useQuery } from "@tanstack/react-query";
import { weatherAPI } from "../api/weather";

// Creating object for creating the keys.
export const WEATHER_KEYS = {
    weather: (coords: Coordinates) => ["weather", coords] as const,
    forecast: (coords: Coordinates) => ["forecast", coords] as const,
    location: (coords: Coordinates) => ["location", coords] as const,
    search: (query: string) => ["location-search", query] as const,
} as const;


export function useWeatherQuery(coordinates: Coordinates | null) {
    return useQuery({
        queryKey: WEATHER_KEYS.weather(coordinates ?? {lat: 0, lon: 0}),
        // (query function) the main when we run useWeatherQuery (the API call).
        queryFn: () => 
            coordinates ? weatherAPI.getCurrentWeather(coordinates) : null, 
        enabled: !!coordinates, // if the coordinates are not present it will be set to false.
    });
}

export function useForecastQuery(coordinates: Coordinates | null) {
    return useQuery({
        queryKey: WEATHER_KEYS.forecast(coordinates ?? {lat: 0, lon: 0}),
        // (query function) the main when we run useWeatherQuery (the API call).
        queryFn: () => 
            coordinates ? weatherAPI.getForecast(coordinates) : null, 
        enabled: !!coordinates, // if the coordinates are not present it will be set to false.
    });
}

export function useReverseGeocodeQuery(coordinates: Coordinates | null) {
    return useQuery({
        queryKey: WEATHER_KEYS.location(coordinates ?? {lat: 0, lon: 0}),
        // (query function) the main when we run useWeatherQuery (the API call).
        queryFn: () => 
            coordinates ? weatherAPI.reverseGeocode(coordinates) : null, 
        enabled: !!coordinates, // if the coordinates are not present it will be set to false.
    });
}

export function useLocationSearch(query: string) {
    return useQuery({
        queryKey: WEATHER_KEYS.search(query),
        // (query function) the main when we run useWeatherQuery (the API call).
        queryFn: () => weatherAPI.searchLocations(query), 
        enabled: query.length >= 2, // if the coordinates are not present it will be set to false.
    });
}