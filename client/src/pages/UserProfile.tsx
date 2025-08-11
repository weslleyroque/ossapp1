import React, { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Star, Upload, ArrowLeft, Edit, Save, X, Video, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { FileUpload } from "@/components/ui/file-upload";
import { useAuth } from "@/context/AuthContext";
import { z } from "zod";

// Form schemas
const userProfileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  bio: z.string().optional(),
});

const userRatingSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, "Comment must be at least 10 characters"),
});

type UserProfileForm = z.infer<typeof userProfileSchema>;
type UserRatingForm = z.infer<typeof userRatingSchema>;

interface UserProfileProps {
  userId?: string; // If viewing another user's profile
  onBack?: () => void;
}

export default function UserProfile({ userId, onBack }: UserProfileProps) {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [profileImageUrl, setProfileImageUrl] = useState<string>("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>("");
  
  // Determine if viewing own profile or another user's
  const isOwnProfile = !userId || userId === currentUser?.id;
  const profileUserId = userId || currentUser?.id;

  // Fetch user profile data
  const { data: profileUser, isLoading: userLoading } = useQuery({
    queryKey: ["/api/users", profileUserId],
    enabled: !!profileUserId,
  });

  // Fetch user ratings
  const { data: ratings = [], isLoading: ratingsLoading } = useQuery({
    queryKey: ["/api/users", profileUserId, "ratings"],
    enabled: !!profileUserId,
  });

  // Profile form
  const profileForm = useForm<UserProfileForm>({
    resolver: zodResolver(userProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      bio: "",
    },
  });

  // Rating form
  const ratingForm = useForm<UserRatingForm>({
    resolver: zodResolver(userRatingSchema),
    defaultValues: {
      rating: 5,
      comment: "",
    },
  });

  // Update form values when profileUser data loads
  useEffect(() => {
    if (profileUser) {
      profileForm.reset({
        firstName: profileUser.firstName || "",
        lastName: profileUser.lastName || "",
        bio: profileUser.bio || "",
      });
      setProfileImageUrl(profileUser.profileImage || "");
      setVideoUrl(profileUser.introVideo || "");
    }
  }, [profileUser, profileForm]);

  // Profile update mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: UserProfileForm & { profileImage?: string; introVideo?: string }) => {
      const response = await fetch(`/api/users/${profileUserId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ["/api/users", profileUserId] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    },
  });

  // Rating submission mutation
  const createRatingMutation = useMutation({
    mutationFn: async (data: UserRatingForm) => {
      return apiRequest(`/api/users/${profileUserId}/ratings`, {
        method: "POST",
        body: JSON.stringify({
          ...data,
          raterId: currentUser?.id,
        }),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Rating submitted successfully",
      });
      setShowRatingForm(false);
      ratingForm.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/users", profileUserId, "ratings"] });
    },
    onError: (error) => {
      toast({
        title: "Error", 
        description: "Failed to submit rating",
        variant: "destructive",
      });
    },
  });

  // File upload handlers
  const handleProfileImageUpload = (file: File) => {
    setProfileImageFile(file);
    const url = URL.createObjectURL(file);
    setProfileImageUrl(url);
  };

  const handleVideoUpload = (file: File) => {
    setVideoFile(file);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
  };

  // Form submission handlers
  const onSubmitProfile = async (data: UserProfileForm) => {
    let profileImageData = profileImageUrl;
    let videoData = videoUrl;

    // In a real app, you would upload files to a service like AWS S3
    // For now, we'll just use the blob URLs
    if (profileImageFile) {
      // Upload logic would go here
      profileImageData = URL.createObjectURL(profileImageFile);
    }

    if (videoFile) {
      // Upload logic would go here  
      videoData = URL.createObjectURL(videoFile);
    }

    updateProfileMutation.mutate({
      ...data,
      profileImage: profileImageData,
      introVideo: videoData,
    });
  };

  const onSubmitRating = (data: UserRatingForm) => {
    createRatingMutation.mutate(data);
  };

  // Calculate average rating
  const averageRating = ratings.length > 0 
    ? ratings.reduce((sum, rating) => sum + rating.rating, 0) / ratings.length 
    : 0;

  if (userLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!profileUser) {
    return <div className="flex items-center justify-center min-h-screen">User not found</div>;
  }

  // Role-based view logic
  const isInstructor = profileUser.role === "instructor";
  const canRateUser = currentUser && currentUser.id !== profileUserId && 
    ((currentUser.role === "instructor" && profileUser.role === "student") ||
     (currentUser.role === "student" && profileUser.role === "instructor"));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        {onBack && (
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 text-bjj-red hover:text-red-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        )}

        {/* Profile Header */}
        <Card className="mb-6">
          <CardHeader className="text-center">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="w-32 h-32">
                <AvatarImage src={profileImageUrl} />
                <AvatarFallback className="text-2xl">
                  {profileUser.firstName[0]}{profileUser.lastName[0]}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="text-3xl font-bold">
                  {profileUser.firstName} {profileUser.lastName}
                </h1>
                <Badge variant={isInstructor ? "destructive" : "secondary"} className="mt-2">
                  {isInstructor ? "Instructor" : "Student"}
                </Badge>
              </div>

              {ratings.length > 0 && (
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= averageRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {averageRating.toFixed(1)} ({ratings.length} {ratings.length === 1 ? "review" : "reviews"})
                  </span>
                </div>
              )}

              {isOwnProfile && (
                <Button
                  onClick={() => setIsEditing(!isEditing)}
                  variant="outline"
                  size="sm"
                >
                  {isEditing ? <X className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent>
            {isEditing ? (
              <Form {...profileForm}>
                <form onSubmit={profileForm.handleSubmit(onSubmitProfile)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={profileForm.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={profileForm.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={profileForm.control}
                    name="bio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bio</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            placeholder="Tell us about yourself..."
                            className="min-h-[100px]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FileUpload
                    label="Profile Image"
                    fileType="image"
                    accept="image/*"
                    onFileSelect={handleProfileImageUpload}
                    onRemove={() => {
                      setProfileImageFile(null);
                      setProfileImageUrl("");
                    }}
                    previewUrl={profileImageUrl}
                    maxSize={5}
                  />

                  {isInstructor && (
                    <FileUpload
                      label="Introduction Video (1 minute max)"
                      fileType="video"
                      accept="video/*"
                      onFileSelect={handleVideoUpload}
                      onRemove={() => {
                        setVideoFile(null);
                        setVideoUrl("");
                      }}
                      previewUrl={videoUrl}
                      maxSize={50}
                    />
                  )}

                  <Button 
                    type="submit" 
                    disabled={updateProfileMutation.isPending}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </Form>
            ) : (
              <div className="space-y-4">
                {profileUser.bio && (
                  <div>
                    <h3 className="font-semibold mb-2">About</h3>
                    <p className="text-gray-700 dark:text-gray-300">{profileUser.bio}</p>
                  </div>
                )}

                {isInstructor && videoUrl && (
                  <div>
                    <h3 className="font-semibold mb-2">Introduction Video</h3>
                    <video
                      src={videoUrl}
                      controls
                      className="w-full max-w-md rounded-lg"
                    >
                      Your browser does not support video playback.
                    </video>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Ratings Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Ratings & Reviews</CardTitle>
              {canRateUser && !showRatingForm && (
                <Button onClick={() => setShowRatingForm(true)} size="sm">
                  Add Review
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent>
            {showRatingForm && (
              <div className="mb-6 p-4 border rounded-lg">
                <h3 className="font-semibold mb-4">Write a Review</h3>
                <Form {...ratingForm}>
                  <form onSubmit={ratingForm.handleSubmit(onSubmitRating)} className="space-y-4">
                    <FormField
                      control={ratingForm.control}
                      name="rating"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rating</FormLabel>
                          <FormControl>
                            <div className="flex space-x-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => field.onChange(star)}
                                  className="focus:outline-none"
                                >
                                  <Star
                                    className={`w-6 h-6 ${
                                      star <= field.value 
                                        ? "fill-yellow-400 text-yellow-400" 
                                        : "text-gray-300"
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={ratingForm.control}
                      name="comment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Comment</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="Share your experience..."
                              className="min-h-[80px]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex space-x-2">
                      <Button 
                        type="submit" 
                        size="sm"
                        disabled={createRatingMutation.isPending}
                      >
                        {createRatingMutation.isPending ? "Submitting..." : "Submit Review"}
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setShowRatingForm(false);
                          ratingForm.reset();
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>
            )}

            {ratingsLoading ? (
              <div>Loading ratings...</div>
            ) : ratings.length > 0 ? (
              <div className="space-y-4">
                {ratings.map((rating) => (
                  <div key={rating.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= rating.rating 
                                ? "fill-yellow-400 text-yellow-400" 
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(rating.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{rating.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No reviews yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}