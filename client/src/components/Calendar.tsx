import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { mockAvailabilityData } from "@/data/mockData";
import type { Instructor } from "@shared/schema";

interface CalendarProps {
  instructor: Instructor;
}

export default function Calendar({ instructor }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState("2024-12-10");
  const [selectedTime, setSelectedTime] = useState("2:00 PM");
  const { openBookingModal } = useAppContext();

  // Mock calendar data for December 2024
  const calendarDays = [
    { date: "2024-12-08", day: 8, available: true },
    { date: "2024-12-09", day: 9, available: true },
    { date: "2024-12-10", day: 10, available: true },
    { date: "2024-12-11", day: 11, available: true },
    { date: "2024-12-12", day: 12, available: true },
    { date: "2024-12-13", day: 13, available: true },
    { date: "2024-12-14", day: 14, available: true },
    { date: "2024-12-15", day: 15, available: true },
    { date: "2024-12-16", day: 16, available: true },
    { date: "2024-12-17", day: 17, available: true },
    { date: "2024-12-18", day: 18, available: true },
    { date: "2024-12-19", day: 19, available: true },
    { date: "2024-12-20", day: 20, available: true },
    { date: "2024-12-21", day: 21, available: true },
  ];

  const availableTimes = mockAvailabilityData[selectedDate as keyof typeof mockAvailabilityData] || [];

  const handleBookNow = () => {
    // Use the first lesson type as default, or could be made selectable
    const defaultLessonType = instructor.lessonTypes[0];
    
    openBookingModal({
      instructorId: instructor.id,
      instructorName: instructor.name,
      lessonType: defaultLessonType.name,
      date: new Date(selectedDate).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      time: selectedTime,
      price: defaultLessonType.price
    });
  };

  return (
    <div className="space-y-4">
      {/* Calendar */}
      <div className="bg-white rounded border">
        <div className="p-4 border-b bg-bjj-red text-white text-center font-semibold flex items-center justify-between">
          <Button variant="ghost" size="icon" className="text-white hover:bg-red-600">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span>December 2024</span>
          <Button variant="ghost" size="icon" className="text-white hover:bg-red-600">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 p-2 text-center text-sm">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="font-semibold text-gray-600 p-2">{day}</div>
          ))}
          
          {/* Empty cells for calendar alignment */}
          <div className="p-2"></div>
          <div className="p-2"></div>
          <div className="p-2"></div>
          <div className="p-2"></div>
          <div className="p-2"></div>
          <div className="p-2"></div>
          <div className="p-2 text-gray-400">1</div>
          <div className="p-2 text-gray-400">2</div>
          <div className="p-2 text-gray-400">3</div>
          <div className="p-2 text-gray-400">4</div>
          <div className="p-2 text-gray-400">5</div>
          <div className="p-2 text-gray-400">6</div>
          <div className="p-2 text-gray-400">7</div>
          
          {calendarDays.map((day) => (
            <button
              key={day.date}
              onClick={() => setSelectedDate(day.date)}
              className={`p-2 text-gray-900 cursor-pointer hover:bg-bjj-red hover:text-white rounded transition-colors ${
                selectedDate === day.date ? 'bg-bjj-red text-white' : ''
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>
      </div>

      {/* Available Times */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
          <Clock className="h-4 w-4 mr-1" />
          Available Times
        </label>
        <div className="grid grid-cols-2 gap-2">
          {availableTimes.map((time: string) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`p-2 text-sm border border-gray-300 rounded hover:border-bjj-red hover:text-bjj-red transition-colors ${
                selectedTime === time ? 'bg-bjj-red text-white' : ''
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <Button 
        onClick={handleBookNow}
        disabled={!selectedDate || !selectedTime || availableTimes.length === 0}
        className="w-full bg-bjj-red text-white font-semibold hover:bg-red-700 transition-colors"
      >
        Book Now - ${instructor.lessonTypes[0]?.price || 120}
      </Button>
    </div>
  );
}
