import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Users, 
  UserCheck, 
  UserX, 
  Calendar, 
  Ban, 
  CheckCircle, 
  XCircle, 
  Shield, 
  Plus,
  Eye,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { z } from "zod";

// Form schemas
const eventFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  image: z.string().min(1, "Image URL is required"),
  date: z.string().min(1, "Date is required"),
  location: z.string().min(1, "Location is required"),
  price: z.number().min(0, "Price must be positive"),
  category: z.string().min(1, "Category is required"),
});

type EventForm = z.infer<typeof eventFormSchema>;

export default function AdminDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showEventForm, setShowEventForm] = useState(false);

  // Fetch all users
  const { data: allUsers = [], isLoading: usersLoading } = useQuery({
    queryKey: ["/api/admin/users"],
  });

  // Fetch instructor applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery({
    queryKey: ["/api/admin/instructor-applications"],
  });

  // Fetch events
  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ["/api/events"],
  });

  // Event form
  const eventForm = useForm<EventForm>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      image: "",
      date: "",
      location: "",
      price: 0,
      category: "",
    },
  });

  // User action mutations
  const banUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("PUT", `/api/admin/users/${userId}/ban`);
    },
    onSuccess: () => {
      toast({ title: "Success", description: "User banned successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to ban user", variant: "destructive" });
    },
  });

  const suspendUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("PUT", `/api/admin/users/${userId}/suspend`);
    },
    onSuccess: () => {
      toast({ title: "Success", description: "User suspended successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to suspend user", variant: "destructive" });
    },
  });

  // Application review mutations
  const reviewApplicationMutation = useMutation({
    mutationFn: async ({ applicationId, action }: { applicationId: string; action: "approve" | "reject" }) => {
      return apiRequest("POST", `/api/admin/instructor-applications/${applicationId}/${action}`);
    },
    onSuccess: (_, variables) => {
      toast({ 
        title: "Success", 
        description: `Application ${variables.action}d successfully` 
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/instructor-applications"] });
      setSelectedApplication(null);
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to process application", 
        variant: "destructive" 
      });
    },
  });

  // Create event mutation
  const createEventMutation = useMutation({
    mutationFn: async (data: EventForm) => {
      return apiRequest("POST", "/api/admin/events", data);
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Event created successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      setShowEventForm(false);
      eventForm.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create event", variant: "destructive" });
    },
  });

  const onSubmitEvent = (data: EventForm) => {
    createEventMutation.mutate(data);
  };

  // Check admin access
  if (!user || user.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900">Access Denied</h1>
          <p className="text-gray-600">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  const pendingApplications = applications.filter(app => app.status === "pending");
  const students = allUsers.filter(user => user.role === "student");
  const instructors = allUsers.filter(user => user.role === "instructor");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-2 sm:p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Shield className="w-8 h-8 text-bjj-red mr-3" />
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Welcome back, {user.firstName}. Platform oversight and management center.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allUsers.length}</div>
              <div className="text-xs text-gray-500">
                {students.length} students, {instructors.length} instructors
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingApplications.length}</div>
              <div className="text-xs text-gray-500">Instructor applications</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{events.length}</div>
              <div className="text-xs text-gray-500">Active events</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Active Instructors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{instructors.length}</div>
              <div className="text-xs text-gray-500">Verified instructors</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
            <TabsTrigger value="users" className="text-xs sm:text-sm">Users</TabsTrigger>
            <TabsTrigger value="applications" className="text-xs sm:text-sm">Apps</TabsTrigger>
            <TabsTrigger value="events" className="text-xs sm:text-sm">Events</TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs sm:text-sm">Analytics</TabsTrigger>
          </TabsList>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  User Management
                </CardTitle>
                <CardDescription>
                  Manage all platform users, ban or suspend accounts as needed.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {usersLoading ? (
                  <div className="text-center py-8">Loading users...</div>
                ) : (
                  <div className="space-y-3 sm:space-y-4">
                    {allUsers.map((user) => (
                      <div key={user.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg space-y-3 sm:space-y-0">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                            {user.firstName[0]}{user.lastName[0]}
                          </div>
                          <div>
                            <h4 className="font-semibold">
                              {user.firstName} {user.lastName}
                            </h4>
                            <p className="text-sm text-gray-600">{user.email}</p>
                            <Badge variant={user.role === "instructor" ? "destructive" : "secondary"}>
                              {user.role}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {user.role !== "admin" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => suspendUserMutation.mutate(user.id)}
                                disabled={suspendUserMutation.isPending}
                              >
                                <Clock className="w-4 h-4 mr-1" />
                                Suspend
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => banUserMutation.mutate(user.id)}
                                disabled={banUserMutation.isPending}
                              >
                                <Ban className="w-4 h-4 mr-1" />
                                Ban
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Instructor Applications */}
          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserCheck className="w-5 h-5 mr-2" />
                  Instructor Applications
                </CardTitle>
                <CardDescription>
                  Review and approve instructor applications with IBJJF verification.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applicationsLoading ? (
                  <div className="text-center py-8">Loading applications...</div>
                ) : pendingApplications.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No pending applications
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingApplications.map((application) => (
                      <div key={application.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-semibold">Application #{application.id.slice(-8)}</h4>
                            <p className="text-sm text-gray-600">
                              Submitted: {new Date(application.submittedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                            Pending Review
                          </Badge>
                        </div>

                        {/* User Account Information */}
                        <div className="mb-4 p-3 bg-gray-50 rounded-lg border">
                          <h5 className="font-semibold text-sm mb-2 text-gray-700">Account Details</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div>
                              <strong>Name:</strong> {application.user?.firstName} {application.user?.lastName}
                            </div>
                            <div>
                              <strong>Email:</strong> {application.user?.email}
                            </div>
                            <div>
                              <strong>User ID:</strong> {application.user?.id?.slice(-8)}
                            </div>
                            <div>
                              <strong>Current Role:</strong> 
                              <Badge variant="secondary" className="ml-2 text-xs">
                                {application.user?.role}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <strong>IBJJF Number:</strong> {application.ibjjfNumber}
                          </div>
                          <div>
                            <strong>Belt Rank:</strong> {application.belt}
                          </div>
                          <div>
                            <strong>Academy:</strong> {application.academy || "Not specified"}
                          </div>
                          <div>
                            <strong>Hourly Rate:</strong> ${application.hourlyRate}
                          </div>
                        </div>

                        <div className="mb-4">
                          <strong>Experience:</strong>
                          <p className="text-sm text-gray-700 mt-1">{application.experience}</p>
                        </div>

                        {application.bio && (
                          <div className="mb-4">
                            <strong>Bio:</strong>
                            <p className="text-sm text-gray-700 mt-1">{application.bio}</p>
                          </div>
                        )}

                        <div className="flex space-x-2 pt-4 border-t">
                          <Button
                            size="sm"
                            onClick={() => reviewApplicationMutation.mutate({ 
                              applicationId: application.id, 
                              action: "approve" 
                            })}
                            disabled={reviewApplicationMutation.isPending}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => reviewApplicationMutation.mutate({ 
                              applicationId: application.id, 
                              action: "reject" 
                            })}
                            disabled={reviewApplicationMutation.isPending}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Management */}
          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Event Management
                    </CardTitle>
                    <CardDescription>
                      Create and manage platform events and competitions.
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowEventForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Event
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {showEventForm && (
                  <div className="mb-6 p-4 border rounded-lg">
                    <h3 className="font-semibold mb-4">Create New Event</h3>
                    <Form {...eventForm}>
                      <form onSubmit={eventForm.handleSubmit(onSubmitEvent)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={eventForm.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Event Title</FormLabel>
                                <FormControl>
                                  <Input {...field} placeholder="BJJ Championship 2024" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={eventForm.control}
                            name="category"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Category</FormLabel>
                                <FormControl>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Competition">Competition</SelectItem>
                                      <SelectItem value="Workshop">Workshop</SelectItem>
                                      <SelectItem value="Seminar">Seminar</SelectItem>
                                      <SelectItem value="Tournament">Tournament</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={eventForm.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Description</FormLabel>
                              <FormControl>
                                <Textarea {...field} placeholder="Event description..." />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={eventForm.control}
                            name="date"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Date</FormLabel>
                                <FormControl>
                                  <Input {...field} type="date" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={eventForm.control}
                            name="location"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Location</FormLabel>
                                <FormControl>
                                  <Input {...field} placeholder="Event location" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={eventForm.control}
                            name="price"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Price ($)</FormLabel>
                                <FormControl>
                                  <Input 
                                    {...field} 
                                    type="number" 
                                    min="0"
                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={eventForm.control}
                          name="image"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Image URL</FormLabel>
                              <FormControl>
                                <Input {...field} placeholder="https://..." />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex space-x-2">
                          <Button type="submit" disabled={createEventMutation.isPending}>
                            {createEventMutation.isPending ? "Creating..." : "Create Event"}
                          </Button>
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => {
                              setShowEventForm(false);
                              eventForm.reset();
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </div>
                )}

                {eventsLoading ? (
                  <div className="text-center py-8">Loading events...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((event) => (
                      <Card key={event.id}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{event.title}</CardTitle>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{event.category}</Badge>
                            <span className="text-lg font-bold text-bjj-red">
                              ${event.price}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>{event.date}</span>
                            <span>{event.location}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Analytics</CardTitle>
                <CardDescription>
                  Overview of platform performance and user activity.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  Analytics dashboard coming soon...
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}