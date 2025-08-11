import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppContext } from "@/context/AppContext";
import { bundleDiscounts } from "@/data/mockData";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function BookingModal() {
  const { isBookingModalOpen, bookingData, closeBookingModal } = useAppContext();
  const [selectedBundle, setSelectedBundle] = useState("1");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createBookingMutation = useMutation({
    mutationFn: async (booking: any) => {
      const response = await apiRequest("POST", "/api/bookings", booking);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      toast({
        title: "Booking Confirmed!",
        description: "You will receive a confirmation email shortly.",
      });
      closeBookingModal();
    },
    onError: () => {
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (!bookingData) return null;

  const selectedBundleOption = bundleDiscounts.find(b => b.lessons.toString() === selectedBundle);
  const discount = selectedBundleOption?.discount || 0;
  const originalPrice = bookingData.price * parseInt(selectedBundle);
  const discountAmount = (originalPrice * discount) / 100;
  const finalPrice = originalPrice - discountAmount;

  const handleConfirmBooking = () => {
    const booking = {
      instructorId: bookingData.instructorId,
      instructorName: bookingData.instructorName,
      studentName: "John Doe", // This would come from user context
      lessonType: bookingData.lessonType,
      date: bookingData.date,
      time: bookingData.time,
      price: finalPrice,
      status: "Pending"
    };

    createBookingMutation.mutate(booking);
  };

  return (
    <Dialog open={isBookingModalOpen} onOpenChange={closeBookingModal}>
      <DialogContent className="max-w-md" aria-describedby="booking-dialog-description">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Book Your Lesson</DialogTitle>
          <p id="booking-dialog-description" className="sr-only">
            Complete your lesson booking with lesson details, date, time and payment options.
          </p>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Type</label>
            <Select value={bookingData.lessonType} disabled>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={bookingData.lessonType}>
                  {bookingData.lessonType} - ${bookingData.price}/hr
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input 
                type="text" 
                value={bookingData.date}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50" 
                readOnly 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
              <input 
                type="text" 
                value={bookingData.time}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50" 
                readOnly 
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bundle Option</label>
            <Select value={selectedBundle} onValueChange={setSelectedBundle}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {bundleDiscounts.map((bundle) => (
                  <SelectItem key={bundle.lessons} value={bundle.lessons.toString()}>
                    {bundle.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span>Subtotal:</span>
              <span>${originalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span>Discount ({discount}%):</span>
              <span className="text-green-600">-${discountAmount.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between items-center font-bold">
              <span>Total:</span>
              <span className="text-bjj-red">${finalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <Button 
          onClick={handleConfirmBooking}
          disabled={createBookingMutation.isPending}
          className="w-full bg-bjj-red text-white font-semibold hover:bg-red-700 transition-colors mt-6"
        >
          {createBookingMutation.isPending ? "Processing..." : "Confirm Booking"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
