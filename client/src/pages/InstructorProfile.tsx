import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Star, BookOpen, Trophy, Users, Calendar, ArrowLeft, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/context/AuthContext";
import { z } from "zod";

// Form schemas
const studentRatingSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, "Comment must be at least 10 characters"),
});

type StudentRatingForm = z.infer<typeof studentRatingSchema>;

interface InstructorProfileProps {
  instructorId: string;
  onBack?: () => void;
}

export default function InstructorProfile({ instructorId, onBack }: InstructorProfileProps) {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [showRatingForm, setShowRatingForm] = useState(false);
  
  // Fetch instructor data
  const { data: instructor, isLoading: instructorLoading } = useQuery({
    queryKey: ["/api/instructors", instructorId],
  });

  // Fetch instructor user data (for profile info and ratings)
  const { data: instructorUser, isLoading: userLoading } = useQuery({
    queryKey: ["/api/users", instructor?.userId],
    enabled: !!instructor?.userId,
  });

  // Fetch instructor ratings
  const { data: ratings = [], isLoading: ratingsLoading } = useQuery({
    queryKey: ["/api/users", instructor?.userId, "ratings"],
    enabled: !!instructor?.userId,
  });

  // Rating form
  const ratingForm = useForm<StudentRatingForm>({
    resolver: zodResolver(studentRatingSchema),
    defaultValues: {
      rating: 5,
      comment: "",
    },
  });

  // Rating submission mutation
  const createRatingMutation = useMutation({
    mutationFn: async (data: StudentRatingForm) => {
      return apiRequest(`/api/users/${instructor.userId}/ratings`, {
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
      queryClient.invalidateQueries({ queryKey: ["/api/users", instructor?.userId, "ratings"] });
    },
    onError: (error) => {
      toast({
        title: "Error", 
        description: "Failed to submit rating",
        variant: "destructive",
      });
    },
  });

  const onSubmitRating = (data: StudentRatingForm) => {
    createRatingMutation.mutate(data);
  };

  // Calculate average rating
  const averageRating = ratings.length > 0 
    ? ratings.reduce((sum, rating) => sum + rating.rating, 0) / ratings.length 
    : 0;

  if (instructorLoading || userLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!instructor || !instructorUser) {
    return <div className="flex items-center justify-center min-h-screen">Instructor not found</div>;
  }

  // Check if user can rate this instructor (only students can rate instructors)
  const canRate = currentUser && currentUser.role === "student" && currentUser.id !== instructor.userId;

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
            Back to Instructors
          </Button>
        )}

        {/* Profile Header */}
        <Card className="mb-6">
          <CardHeader className="text-center">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="w-32 h-32">
                <AvatarImage src={instructorUser.profileImage || instructor.image} />
                <AvatarFallback className="text-2xl">
                  {instructorUser.firstName[0]}{instructorUser.lastName[0]}
                </AvatarFallback>
              </Avatar>

              <div>
                <div className="flex items-center justify-center gap-3">
                  <h1 className="text-3xl font-bold">
                    {instructorUser.firstName} {instructorUser.lastName}
                  </h1>
                  {instructor.isVerified && (
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <Badge variant="destructive" className="mt-2">
                  {instructor.beltRank} - {instructor.martialArts.join(", ")}
                </Badge>
                <p className="text-lg font-semibold text-bjj-red mt-2">
                  ${instructor.pricePerHour}/hour
                </p>
                {instructor.isVerified && (
                  <p className="text-sm text-green-600 mt-1">✓ IBJJF Verified Instructor</p>
                )}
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
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center text-bjj-red mb-1">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold">{instructor.experience}</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div>
                  <div className="flex items-center justify-center text-bjj-red mb-1">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold">{instructor.studentsCount}</div>
                  <div className="text-sm text-gray-600">Students</div>
                </div>
                <div>
                  <div className="flex items-center justify-center text-bjj-red mb-1">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold">{instructor.competitionsWon}</div>
                  <div className="text-sm text-gray-600">Competitions Won</div>
                </div>
                <div>
                  <div className="flex items-center justify-center text-bjj-red mb-1">
                    <Star className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold">{instructor.rating}</div>
                  <div className="text-sm text-gray-600">Overall Rating</div>
                </div>
              </div>

              <Separator />

              {/* Bio */}
              <div>
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {instructorUser.bio || instructor.bio}
                </p>
              </div>

              {/* Introduction Video */}
              {instructorUser.introVideo && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Introduction Video</h3>
                  <video
                    src={instructorUser.introVideo}
                    controls
                    className="w-full max-w-2xl rounded-lg"
                  >
                    Your browser does not support video playback.
                  </video>
                </div>
              )}

              {/* Lesson Types */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Lesson Types</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {instructor.lessonTypes.map((lesson, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <h4 className="font-medium">{lesson.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {lesson.duration} min - ${lesson.price}
                      </p>
                      <p className="text-sm mt-2">{lesson.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ratings & Reviews Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Student Reviews</CardTitle>
              {canRate && !showRatingForm && (
                <Button onClick={() => setShowRatingForm(true)} size="sm">
                  Write Review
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
                              placeholder="Share your experience with this instructor..."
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
              <div>Loading reviews...</div>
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