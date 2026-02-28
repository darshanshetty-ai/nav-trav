"use client";

import { useState, useEffect } from 'react';
// import { useSearchParams } from 'next/navigation'; // Optional: Use for URL search
import PlaceCard from "@/components/PlaceCard";
import { places } from "@/lib/data";
import { Search } from 'lucide-react';

export default function PlacesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredPlaces, setFilteredPlaces] = useState([]);

    useEffect(() => {
        // Initial load: show all approved places
        const approved = places.filter(p => p.status === "Approved");
        setFilteredPlaces(approved);
    }, []);

    useEffect(() => {
        const approved = places.filter(p => p.status === "Approved");
        const results = approved.filter(place =>
            place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            place.location.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredPlaces(results);
    }, [searchTerm]);

    return (
        <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">
                            {searchTerm ? `Search Results for "${searchTerm}"` : "All Tourist Places"}
                        </h1>
                        <p className="text-muted mt-2">
                            Showing {filteredPlaces.length} destination{filteredPlaces.length !== 1 && 's'}
                        </p>
                    </div>

                    <div className="relative w-full md:w-96">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-muted" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search places..."
                            className="block w-full pl-10 pr-3 py-3 border border-border rounded-lg leading-5 bg-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition duration-150 ease-in-out sm:text-sm shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {filteredPlaces.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredPlaces.map((place) => (
                            <PlaceCard key={place.id} place={place} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-xl text-muted">No places found matching your search.</p>
                        <button
                            onClick={() => setSearchTerm("")}
                            className="mt-4 text-primary font-medium hover:underline"
                        >
                            Clear Search
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
