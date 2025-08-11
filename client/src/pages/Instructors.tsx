import { useQuery } from "@tanstack/react-query";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InstructorCard from "@/components/InstructorCard";
import { useAppContext } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { martialArtsOptions, getPriceRangeOptions } from "@/data/mockData";
import type { Instructor } from "@shared/schema";
import LocationField from "@/components/LocationField";

export default function Instructors() {
  const { searchFilters, setSearchFilters } = useAppContext();
  const { formatPrice, country } = useLanguage();
  
  const { data: instructors, isLoading } = useQuery<Instructor[]>({
    queryKey: ['/api/instructors'],
  });

  const filteredInstructors = instructors?.filter((instructor) => {
    if (searchFilters.martialArt && searchFilters.martialArt !== "All Martial Arts") {
      const hasMatchingArt = instructor.martialArts.some(art => 
        art.toLowerCase().includes(searchFilters.martialArt.toLowerCase())
      );
      if (!hasMatchingArt) return false;
    }

    if (searchFilters.minPrice && instructor.pricePerHour < searchFilters.minPrice) return false;
    if (searchFilters.maxPrice && instructor.pricePerHour > searchFilters.maxPrice) return false;

    return true;
  }) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Instructor</h1>
        <p className="text-xl text-gray-600">Browse our network of experienced martial arts instructors</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Search className="inline h-4 w-4 mr-1" />
              Martial Art
            </label>
            <Select
              value={searchFilters.martialArt}
              onValueChange={(value) => setSearchFilters({ ...searchFilters, martialArt: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="All Martial Arts" />
              </SelectTrigger>
              <SelectContent>
                {martialArtsOptions.map((option) => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <LocationField
            value={searchFilters.location}
            onChange={(value) => setSearchFilters({ ...searchFilters, location: value })}
            placeholder={`City or ${country.locationLabel}`}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder={`Min ${country.currency}${formatPrice(0).slice(1)}`}
                value={searchFilters.minPrice || ''}
                onChange={(e) => setSearchFilters({ ...searchFilters, minPrice: e.target.value ? parseInt(e.target.value) : undefined })}
              />
              <Input
                type="number"
                placeholder={`Max ${country.currency}${formatPrice(0).slice(1)}`}
                value={searchFilters.maxPrice || ''}
                onChange={(e) => setSearchFilters({ ...searchFilters, maxPrice: e.target.value ? parseInt(e.target.value) : undefined })}
              />
            </div>
          </div>
          
          <div className="flex items-end">
            <Button variant="outline" className="w-full">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredInstructors.length} instructor{filteredInstructors.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Instructors Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
              <div className="w-full h-48 bg-gray-200 rounded mb-4"></div>
              <div className="h-6 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ) : filteredInstructors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredInstructors.map((instructor) => (
            <InstructorCard key={instructor.id} instructor={instructor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">No instructors found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search criteria to find more instructors in your area.</p>
            <Button 
              onClick={() => setSearchFilters({ martialArt: '', location: '', priceRange: '' })}
              className="bg-bjj-red text-white hover:bg-red-700"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
