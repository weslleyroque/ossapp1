import { Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Event } from "@shared/schema";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const { toast } = useToast();

  const handleRegister = () => {
    // Mock registration - in a real app this would integrate with payment processing
    toast({
      title: "Registration Started!",
      description: `Registration for ${event.title} has been initiated. You would be redirected to payment processing.`,
    });
  };

  const getPriceLabel = () => {
    if (event.category === 'Online') {
      return '/session';
    } else if (event.category === 'Expo') {
      return '/day';
    } else {
      return '/entry';
    }
  };

  const getButtonText = () => {
    if (event.category === 'Expo') {
      return 'Get Tickets';
    } else if (event.category === 'Online') {
      return 'Join';
    } else {
      return 'Register';
    }
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow card-hover">
      <img 
        src={event.image}
        alt={event.title}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-6">
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <Calendar className="h-4 w-4 mr-2" />
          <span>{event.date}</span>
          <MapPin className="h-4 w-4 ml-4 mr-2" />
          <span>{event.location}</span>
        </div>
        <h3 className="text-xl font-bold mb-2">{event.title}</h3>
        <p className="text-gray-600 mb-4">{event.description}</p>
        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-bjj-red">${event.price}</span>
            <span className="text-gray-600">{getPriceLabel()}</span>
          </div>
          <Button 
            onClick={handleRegister}
            className="bg-bjj-red text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            {getButtonText()}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
