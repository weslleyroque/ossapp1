import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { signUpSchema, signInSchema, type SignUpForm, type SignInForm } from "@shared/schema";

interface AuthProps {
  onAuthSuccess: (user: any) => void;
  initialMode?: "signin" | "signup";
}

export default function Auth({ onAuthSuccess, initialMode = "signin" }: AuthProps) {
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const { toast } = useToast();

  const signUpForm = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
    },
  });

  const signInForm = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signUpMutation = useMutation({
    mutationFn: async (data: SignUpForm) => {
      const response = await apiRequest("POST", "/api/auth/signup", data);
      return response.json();
    },
    onSuccess: (user) => {
      toast({
        title: "Account Created",
        description: "Welcome to OSS! You can now sign in.",
      });
      setMode("signin");
      signUpForm.reset();
    },
    onError: (error) => {
      toast({
        title: "Sign Up Failed", 
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const signInMutation = useMutation({
    mutationFn: async (data: SignInForm) => {
      const response = await apiRequest("POST", "/api/auth/signin", data);
      return response.json();
    },
    onSuccess: (user) => {
      toast({
        title: "Welcome Back",
        description: "Successfully signed in!",
      });
      localStorage.setItem("currentUser", JSON.stringify(user));
      onAuthSuccess(user);
    },
    onError: (error) => {
      toast({
        title: "Sign In Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSignUp = (data: SignUpForm) => {
    signUpMutation.mutate(data);
  };

  const onSignIn = (data: SignInForm) => {
    signInMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-8 h-8 bg-bjj-red rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">OSS</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">
            {mode === "signin" ? "Welcome Back" : "Create Account"}
          </CardTitle>
          <CardDescription>
            {mode === "signin" 
              ? "Sign in to your OSS account"
              : "Join the martial arts community"
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {mode === "signup" ? (
            <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    {...signUpForm.register("firstName")}
                    placeholder="Enter first name"
                  />
                  {signUpForm.formState.errors.firstName && (
                    <p className="text-sm text-red-600">
                      {signUpForm.formState.errors.firstName.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    {...signUpForm.register("lastName")}
                    placeholder="Enter last name"
                  />
                  {signUpForm.formState.errors.lastName && (
                    <p className="text-sm text-red-600">
                      {signUpForm.formState.errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  {...signUpForm.register("email")}
                  placeholder="Enter your email"
                />
                {signUpForm.formState.errors.email && (
                  <p className="text-sm text-red-600">
                    {signUpForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  {...signUpForm.register("password")}
                  placeholder="Create a password (min 8 characters)"
                />
                {signUpForm.formState.errors.password && (
                  <p className="text-sm text-red-600">
                    {signUpForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-bjj-red hover:bg-red-700"
                disabled={signUpMutation.isPending}
              >
                {signUpMutation.isPending ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          ) : (
            <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email">Email</Label>
                <Input
                  id="signin-email"
                  type="email"
                  {...signInForm.register("email")}
                  placeholder="Enter your email"
                />
                {signInForm.formState.errors.email && (
                  <p className="text-sm text-red-600">
                    {signInForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signin-password">Password</Label>
                <Input
                  id="signin-password"
                  type="password"
                  {...signInForm.register("password")}
                  placeholder="Enter your password"
                />
                {signInForm.formState.errors.password && (
                  <p className="text-sm text-red-600">
                    {signInForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-bjj-red hover:bg-red-700"
                disabled={signInMutation.isPending}
              >
                {signInMutation.isPending ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          )}
          
          <Separator />
          
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              {mode === "signin" 
                ? "Don't have an account?" 
                : "Already have an account?"
              }
            </p>
            <Button
              variant="ghost"
              className="text-bjj-red hover:text-red-700"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                signUpForm.reset();
                signInForm.reset();
              }}
            >
              {mode === "signin" ? "Create Account" : "Sign In"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}