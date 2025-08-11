import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, MapPin, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InstructorCard from "@/components/InstructorCard";
import EventCard from "@/components/EventCard";
import { useAppContext } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { martialArtsOptions, featuredInstructorIds } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import LocationField from "@/components/LocationField";
import type { Instructor, Event } from "@shared/schema";

export default function Home() {
  const { searchFilters, setSearchFilters } = useAppContext();
  const { formatPrice, country } = useLanguage();
  const { toast } = useToast();
  
  const { data: instructors, isLoading: instructorsLoading } = useQuery<Instructor[]>({
    queryKey: ['/api/instructors'],
  });

  const { data: events, isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ['/api/events'],
  });

  const featuredInstructors = instructors?.filter(instructor => 
    featuredInstructorIds.includes(instructor.id)
  ) || [];

  const featuredEvents = events?.slice(0, 3) || [];

  const handleSearch = () => {
    // Navigate to instructors page with filters applied
    window.location.href = '/instructors';
  };

  const handleBecomeInstructor = () => {
    toast({
      title: "Become an Instructor",
      description: "Registration form would open here. This feature will redirect to instructor onboarding process.",
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center h-96"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=800')"
        }}
      >
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-md">
            <h2 className="text-4xl font-bold mb-3">
              Find Your Perfect<br />Martial Arts Instructor
            </h2>
            <p className="text-base mb-4">
              Connect with experienced instructors in Brazilian Jiu-Jitsu, MMA, and more. Book lessons, train with the best.
            </p>
            <div className="flex flex-col space-y-2 max-w-xs">
              <Link href="/instructors">
                <Button className="bg-bjj-red text-white px-5 py-2 text-sm font-semibold hover:bg-red-700 transition-colors w-full">
                  Book a Lesson
                </Button>
              </Link>
              <Button 
                onClick={handleBecomeInstructor}
                className="bg-bjj-red text-white px-5 py-2 text-sm font-semibold hover:bg-red-700 transition-colors w-full"
              >
                Become an Instructor
              </Button>
            </div>
          </div>
        </div>
      </div>



      {/* Featured Instructors */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-3xl font-bold text-center mb-12">Featured Instructors</h3>
        
        {instructorsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredInstructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        )}
      </div>

      {/* Featured Events */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50">
        <h3 className="text-3xl font-bold text-center mb-12">Featured Events</h3>
        
        {eventsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-8">
          <Link href="/events">
            <Button className="bg-bjj-red text-white px-6 py-3 text-lg font-semibold hover:bg-red-700 transition-colors">
              View All Events
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
