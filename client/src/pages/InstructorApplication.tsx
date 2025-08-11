import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { instructorApplicationFormSchema, type InstructorApplicationForm } from "@shared/schema";
import { ArrowLeft } from "lucide-react";

interface InstructorApplicationProps {
  user: any;
  onBack: () => void;
  onApplicationSubmitted: () => void;
}

export default function InstructorApplication({ user, onBack, onApplicationSubmitted }: InstructorApplicationProps) {
  const { toast } = useToast();

  const form = useForm<InstructorApplicationForm>({
    resolver: zodResolver(instructorApplicationFormSchema),
    defaultValues: {
      ibjjfNumber: "",
      academy: "",
      belt: "",
      experience: "",
      bio: "",
    },
  });

  const applicationMutation = useMutation({
    mutationFn: async (data: InstructorApplicationForm) => {
      const response = await fetch("/api/instructor-applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "user-id": user.id,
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
        title: "Application Submitted",
        description: "Your instructor application has been submitted for review. We'll notify you once it's processed.",
      });
      onApplicationSubmitted();
    },
    onError: (error) => {
      toast({
        title: "Application Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InstructorApplicationForm) => {
    applicationMutation.mutate(data);
  };

  const beltRanks = [
    "White Belt",
    "Blue Belt", 
    "Purple Belt",
    "Brown Belt",
    "Black Belt",
    "Coral Belt",
    "Red Belt"
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 text-bjj-red hover:text-red-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Become an Instructor</CardTitle>
            <CardDescription>
              Apply to become a verified instructor on OSS. Your IBJJF number will be validated through our internal verification process.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="ibjjfNumber">IBJJF Number *</Label>
                <Input
                  id="ibjjfNumber"
                  {...form.register("ibjjfNumber")}
                  placeholder="Enter your IBJJF registration number"
                />
                <p className="text-sm text-muted-foreground">
                  Your IBJJF number will be verified through our internal validation process
                </p>
                {form.formState.errors.ibjjfNumber && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors.ibjjfNumber.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="academy">Academy/Gym</Label>
                <Input
                  id="academy"
                  {...form.register("academy")}
                  placeholder="Enter your academy or gym name (optional)"
                />
                {form.formState.errors.academy && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors.academy.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="belt">Belt Rank *</Label>
                <Select onValueChange={(value) => form.setValue("belt", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your current belt rank" />
                  </SelectTrigger>
                  <SelectContent>
                    {beltRanks.map((belt) => (
                      <SelectItem key={belt} value={belt}>
                        {belt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.belt && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors.belt.message}
                  </p>
                )}
              </div>



              <div className="space-y-2">
                <Label htmlFor="experience">Teaching Experience *</Label>
                <Textarea
                  id="experience"
                  {...form.register("experience")}
                  placeholder="Describe your teaching experience, years of practice, competitions, etc. (minimum 10 characters)"
                  className="min-h-[100px]"
                />
                {form.formState.errors.experience && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors.experience.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Instructor Bio *</Label>
                <Textarea
                  id="bio"
                  {...form.register("bio")}
                  placeholder="Write a detailed bio about yourself, your martial arts journey, and your teaching philosophy (minimum 20 characters)"
                  className="min-h-[120px]"
                />
                {form.formState.errors.bio && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors.bio.message}
                  </p>
                )}
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  Verification Process
                </h3>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                  <li>• Your IBJJF number will be validated through our internal verification system</li>
                  <li>• Our team will review your application within 2-3 business days</li>
                  <li>• Once approved, your IBJJF number will be displayed on your instructor profile</li>
                  <li>• You'll be notified via email about your application status</li>
                </ul>
              </div>

              <Button
                type="submit"
                className="w-full bg-bjj-red hover:bg-red-700"
                disabled={applicationMutation.isPending}
              >
                {applicationMutation.isPending ? "Submitting Application..." : "Submit Application"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}