import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Calendar, MessageCircle, Settings, Star, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { lessonStatusColors } from "@/data/mockData";
import type { Booking, Instructor } from "@shared/schema";

export default function Dashboard() {
  const { user } = useAuth();
  const { t, formatPrice, country } = useLanguage();
  const { toast } = useToast();
  
  // State for instructor settings
  const [hourlyRate, setHourlyRate] = useState<string>("");
  const [bio, setBio] = useState<string>("");
  
  const { data: bookings, isLoading } = useQuery<Booking[]>({
    queryKey: ['/api/bookings'],
  });

  // Fetch current instructor data if user is instructor
  const { data: instructorData, isLoading: instructorLoading } = useQuery<Instructor>({
    queryKey: ['/api/instructors/me'],
    enabled: user?.role === 'instructor',
  });

  // Initialize form values when instructor data loads
  useEffect(() => {
    if (instructorData) {
      setHourlyRate(instructorData.pricePerHour?.toString() || "");
      setBio(instructorData.bio || "");
    }
  }, [instructorData]);

  // Update hourly rate mutation
  const updateHourlyRateMutation = useMutation({
    mutationFn: async (newRate: number) => {
      return apiRequest('/api/instructors/me/rate', {
        method: 'PUT',
        body: JSON.stringify({ pricePerHour: newRate }),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Hourly rate updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/instructors/me'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update hourly rate",
        variant: "destructive",
      });
    },
  });

  // Update bio mutation
  const updateBioMutation = useMutation({
    mutationFn: async (newBio: string) => {
      return apiRequest('/api/instructors/me/bio', {
        method: 'PUT',
        body: JSON.stringify({ bio: newBio }),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success", 
        description: "Advertisement updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/instructors/me'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update advertisement",
        variant: "destructive",
      });
    },
  });

  // Handle form submissions
  const handleRateUpdate = () => {
    const rate = parseFloat(hourlyRate);
    if (isNaN(rate) || rate <= 0) {
      toast({
        title: "Error",
        description: "Please enter a valid hourly rate",
        variant: "destructive",
      });
      return;
    }
    updateHourlyRateMutation.mutate(rate);
  };

  const handleBioUpdate = () => {
    if (!bio.trim()) {
      toast({
        title: "Error", 
        description: "Advertisement text cannot be empty",
        variant: "destructive",
      });
      return;
    }
    updateBioMutation.mutate(bio.trim());
  };

  const upcomingBookings = bookings?.filter(booking => booking.status === 'Confirmed' || booking.status === 'Pending') || [];
  const totalSpent = bookings?.reduce((sum, booking) => sum + booking.price, 0) || 0;
  const totalEarnings = bookings?.reduce((sum, booking) => sum + booking.price, 0) || 0;

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-8">
        <h1 className="text-xl sm:text-3xl font-bold text-gray-900">{t('dashboard')}</h1>
        <div className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-0">
          {user?.role === 'instructor' ? 'Instructor View' : 'Student View'}
        </div>
      </div>

      <Tabs value={user?.role === 'instructor' ? 'instructor' : user?.role === 'admin' ? 'admin' : 'student'} className="space-y-4 sm:space-y-8">
        <TabsList className={`grid w-full mb-4 sm:mb-8 ${user?.role === 'admin' ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <TabsTrigger value="student" className="text-xs sm:text-sm">{t('student')}</TabsTrigger>
          <TabsTrigger value="instructor" className="text-xs sm:text-sm">{t('instructor')}</TabsTrigger>
          {user?.role === 'admin' && (
            <TabsTrigger value="admin" className="text-xs sm:text-sm">{t('admin')}</TabsTrigger>
          )}
        </TabsList>
        {/* Student Dashboard */}
        <TabsContent value="student" className="space-y-4 sm:space-y-8" style={{ display: user?.role !== 'instructor' ? 'block' : 'none' }}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
            {/* Upcoming Lessons */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    {t('upcoming_lessons')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <div key={i} className="p-4 bg-gray-50 rounded-lg animate-pulse">
                          <div className="h-4 bg-gray-200 rounded mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded"></div>
                        </div>
                      ))}
                    </div>
                  ) : upcomingBookings.length > 0 ? (
                    <div className="space-y-4">
                      {upcomingBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <img
                              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50"
                              alt={booking.instructorName}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="font-semibold">{booking.lessonType} with {booking.instructorName}</h4>
                              <p className="text-sm text-gray-600">{booking.date} at {booking.time}</p>
                              <span className={`text-xs px-2 py-1 rounded ${lessonStatusColors[booking.status as keyof typeof lessonStatusColors]}`}>
                                {booking.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-bjj-red">{formatPrice(booking.price)}</p>
                            <button className="text-sm text-gray-500 hover:text-bjj-red">Reschedule</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No upcoming lessons scheduled</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Student Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lessons Booked</span>
                      <span className="font-bold">{upcomingBookings.length}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Instructors</span>
                      <span className="font-bold">{new Set(upcomingBookings.map(b => b.instructorId)).size}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Recent Messages
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=30&h=30"
                        alt="Marcus"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">Marcus Silva</p>
                        <p className="text-xs text-gray-500 truncate">See you at 2pm</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=30&h=30"
                        alt="Sarah"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">Sarah Chen</p>
                        <p className="text-xs text-gray-500 truncate">Looking forward to our...</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Instructor Dashboard */}
        <TabsContent value="instructor" className="space-y-4 sm:space-y-8" style={{ display: user?.role === 'instructor' ? 'block' : 'none' }}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
            {/* Instructor Settings Panel */}
            <div className="lg:col-span-2">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Instructor Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  {instructorLoading ? (
                    <div className="animate-pulse space-y-4">
                      <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                      <div className="h-10 bg-gray-200 rounded"></div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Hourly Rate ({country.currencySymbol})
                        </label>
                        <div className="flex items-center space-x-2">
                          <Input
                            type="number"
                            value={hourlyRate}
                            onChange={(e) => setHourlyRate(e.target.value)}
                            placeholder="Enter hourly rate"
                            min="0"
                            step="1"
                          />
                          <Button 
                            size="sm" 
                            onClick={handleRateUpdate}
                            disabled={updateHourlyRateMutation.isPending}
                          >
                            {updateHourlyRateMutation.isPending ? "Updating..." : "Update"}
                          </Button>
                        </div>
                        {hourlyRate && (
                          <p className="text-xs text-gray-500 mt-1">
                            Displayed as: {formatPrice(parseFloat(hourlyRate) || 0)}/hr
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Advertisement Text
                        </label>
                        <div className="space-y-2">
                          <Textarea
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Describe your expertise and teaching style..."
                            rows={3}
                          />
                          <Button 
                            size="sm" 
                            className="w-full"
                            onClick={handleBioUpdate}
                            disabled={updateBioMutation.isPending}
                          >
                            {updateBioMutation.isPending ? "Updating..." : "Update Ad"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Today's Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle>Today's Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 border-l-4 border-green-500 rounded">
                      <div>
                        <h4 className="font-semibold">Private Lesson - John Doe</h4>
                        <p className="text-sm text-gray-600">2:00 PM - 3:00 PM</p>
                      </div>
                      <span className="text-green-600 font-bold">$120</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                      <div>
                        <h4 className="font-semibold">Group Session - Beginners Class</h4>
                        <p className="text-sm text-gray-600">6:00 PM - 7:30 PM</p>
                      </div>
                      <span className="text-blue-600 font-bold">$200</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Pending Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                      <div>
                        <h4 className="font-semibold">Semi-Private - Mike & Tom</h4>
                        <p className="text-sm text-gray-600">Dec 15, 2024 at 10:00 AM</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">Accept</Button>
                        <Button size="sm" variant="destructive">Decline</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Instructor Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>This Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lessons Taught</span>
                      <span className="font-bold">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Earnings</span>
                      <span className="font-bold text-green-600">${totalEarnings}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Students</span>
                      <span className="font-bold">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rating</span>
                      <div className="flex items-center">
                        <span className="font-bold mr-1">4.9</span>
                        <div className="flex text-yellow-400 text-sm">
                          <Star className="h-3 w-3 fill-current" />
                          <Star className="h-3 w-3 fill-current" />
                          <Star className="h-3 w-3 fill-current" />
                          <Star className="h-3 w-3 fill-current" />
                          <Star className="h-3 w-3 fill-current" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button className="w-full bg-bjj-red text-white hover:bg-red-700">
                      <Calendar className="h-4 w-4 mr-2" />
                      Update Availability
                    </Button>
                    <Button variant="outline" className="w-full">
                      <DollarSign className="h-4 w-4 mr-2" />
                      View All Bookings
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Settings className="h-4 w-4 mr-2" />
                      Manage Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Admin Dashboard */}
        <TabsContent value="admin" className="space-y-8" style={{ display: user?.role === 'admin' ? 'block' : 'none' }}>
          <div className="text-center py-8">
            <h3 className="text-lg font-semibold mb-4">Admin Dashboard Content</h3>
            <p className="text-gray-600 mb-4">
              For full admin functionality, visit the dedicated admin dashboard:
            </p>
            <Button 
              onClick={() => window.location.href = '/admin'} 
              className="bg-bjj-red hover:bg-red-700 text-white"
            >
              Go to Admin Dashboard
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
