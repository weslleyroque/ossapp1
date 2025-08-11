import { Switch, Route } from "wouter";
import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "./context/AppContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Instructors from "./pages/Instructors";
import InstructorProfile from "./pages/InstructorProfile";
import Events from "./pages/Events";
import Sponsorship from "./pages/Sponsorship";
import Chat from "./pages/Chat";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import InstructorApplication from "./pages/InstructorApplication";
import UserProfile from "./pages/UserProfile";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "@/pages/not-found";

function Router() {
  const { user, isAuthenticated, signIn } = useAuth();
  const [showInstructorApplication, setShowInstructorApplication] = useState(false);

  // For development/prototype, allow access without authentication
  // In production, you would uncomment the authentication check below
  /*
  if (!isAuthenticated) {
    return <Auth onAuthSuccess={signIn} />;
  }
  */

  // If showing instructor application form
  if (showInstructorApplication) {
    return (
      <InstructorApplication
        user={user}
        onBack={() => setShowInstructorApplication(false)}
        onApplicationSubmitted={() => setShowInstructorApplication(false)}
      />
    );
  }

  return (
    <Layout
      onBecomeInstructor={() => setShowInstructorApplication(true)}
    >
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auth/:mode?" component={({ params }) => <Auth initialMode={params?.mode as "signin" | "signup" || "signin"} onAuthSuccess={(user) => {
          signIn(user);
          // Force a redirect to home after successful auth
          window.location.href = "/";
        }} />} />
        <Route path="/instructors" component={Instructors} />
        <Route path="/instructor/:id" component={InstructorProfile} />
        <Route path="/events" component={Events} />
        <Route path="/sponsorship" component={Sponsorship} />
        <Route path="/chat" component={Chat} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/profile" component={() => <UserProfile />} />
        <Route path="/profile/:userId" component={({ params }) => <UserProfile userId={params?.userId} />} />
        <Route path="/admin" component={AdminDashboard} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
            <AppProvider>
              <Toaster />
              <Router />
            </AppProvider>
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
