import { CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator, CommandDialog } from "./ui/command"
import { useLocationSearch } from "../hooks/use-weather";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearchHistory } from "../hooks/use-search-history";
import { Button } from "./ui/button";
import { AiOutlineSearch } from 'react-icons/ai';
import { BiLoader } from 'react-icons/bi';
import { BsXCircleFill } from 'react-icons/bs';
import { PiClockCountdown } from 'react-icons/pi';
import { format } from "date-fns";

const CitySearch = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const { data: locations, isLoading } = useLocationSearch(query);
    const { history, addToHistory, clearHistory } = useSearchHistory();

    const handleSelect = (cityData: string) => {
        const [lat, lon, name, country] = cityData.split("|");

        // Add to search history
        addToHistory.mutate({
            query,
            name,
            lat: parseFloat(lat),
            lon: parseFloat(lon),
            country,
        })

        setOpen(false);
        navigate(`/city/${name}?lat=${lat}/lon=${lon}`)
    }

    return (<>
            <Button
                variant="outline"
                className="relative justify-start w-full text-sm bg-white border border-white searchButton text-muted-foreground sm:pr-12 md:w-40 lg:w-64 bg-opacity-20 border-opacity-30 hover:bg-opacity-30"
                onClick={() => setOpen(true)}
            >
                <AiOutlineSearch className="w-4 h-4 mr-2" />
                Search cities...
            </Button>
            <CommandDialog open={open} onOpenChange={setOpen}>
                <CommandInput
                    placeholder="Search cities..."
                    value={query}
                    onValueChange={setQuery}
                />
                <CommandList>
                    {query.length > 2 && !isLoading && (<CommandEmpty>No cities found.</CommandEmpty>)}


                    {locations && locations.length > 0 && (
                        <CommandGroup heading="Suggestions">
                            {isLoading && (
                                <div>
                                    <BiLoader className="w-4 h-4 animate-spin" />
                                </div>
                            )}
                            {locations.map((location) => {
                                return (
                                    <CommandItem
                                        key={`${location.lat} ${location.lon}`}
                                        value={`${location.lat} | ${location.lon} ${location.name} | ${location.country}`}
                                        onSelect={handleSelect}
                                    >
                                        <AiOutlineSearch className="w-4 h-4 mr-2" />
                                        <span>{location.name}</span>
                                        {location.state && (
                                            <span className="text-sm text-muted-foreground">
                                                , {location.state}
                                            </span>
                                        )}
                                        <span className="text-sm text-muted-foreground">
                                            , {location.country}
                                        </span>
                                    </CommandItem>
                                )
                            })}
                        </CommandGroup>)}



                    {history.length > 0 && (
                        <>
                            <CommandSeparator />
                            <CommandGroup>
                                <div className="flex items-center justify-between px-2 my-2">
                                    <p className="text-muted-foreground">Recent Searches</p>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => clearHistory.mutate()}
                                    >
                                        <BsXCircleFill className="w-4 h-4" />
                                    </Button>
                                </div>
                                {history.map((location) => {
                                    return <CommandItem
                                        key={`${location.lat} ${location.lon}`}
                                        value={`${location.lat} | ${location.lon} ${location.name} | ${location.country}`}
                                        onSelect={handleSelect}
                                    >
                                        <PiClockCountdown className="w-4 h-4 mr-2 text-muted-foreground" />
                                        <span>{location.name}</span>
                                        {location.state && (
                                            <span className="text-sm text-muted-foreground">
                                                , {location.state}
                                            </span>
                                        )}
                                        <span className="text-sm text-muted-foreground">
                                            , {location.country}
                                        </span>
                                        <span className="ml-auto text-xs text-muted-foreground">
                                            {format(location.searchedAt, "MMM d, h:mm a")}
                                        </span>
                                    </CommandItem>
                                })}
                            </CommandGroup>
                        </>
                    )}

                </CommandList>
            </CommandDialog>
        </>
    )
}

export default CitySearch
