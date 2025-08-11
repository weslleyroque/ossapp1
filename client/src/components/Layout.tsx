import { Link, useLocation } from "wouter";
import { MessageCircle, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import BeltIcon from "./BeltIcon";
import BookingModal from "./BookingModal";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import CountrySelector from "@/components/CountrySelector";
import { useLanguage } from "@/context/LanguageContext";

interface LayoutProps {
  children: React.ReactNode;
  onBecomeInstructor?: () => void;
}

export default function Layout({ children, onBecomeInstructor }: LayoutProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();
  const { user, signOut } = useAuth();
  const { t } = useLanguage();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/instructors", label: "Instructors" },
    { path: "/events", label: "Events" },
    { path: "/sponsorship", label: "Gear" },
    { path: "/dashboard", label: "Dashboard" }
  ];

  const isActiveRoute = (path: string) => {
    if (path === "/") {
      return location === "/";
    }
    return location.startsWith(path);
  };

  const handleBecomeInstructor = () => {
    if (onBecomeInstructor) {
      onBecomeInstructor();
    }
  };

  const handleSignOut = () => {
    signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-2xl font-bold text-bjj-black cursor-pointer flex items-center">
                  OSS<BeltIcon />
                </h1>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <button 
                    className={`px-3 py-2 transition-colors ${
                      isActiveRoute(item.path) 
                        ? 'text-bjj-red border-b-2 border-bjj-red' 
                        : 'text-gray-700 hover:text-bjj-red'
                    }`}
                  >
                    {item.label}
                  </button>
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-3">
              <CountrySelector />
              {user ? (
                <>
                  <Link href="/chat">
                    <Button variant="ghost" size="icon" className="text-gray-600 hover:text-bjj-red">
                      <MessageCircle className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.location.href = `/profile`}
                    className="text-sm text-gray-600 hover:text-bjj-red"
                  >
                    Welcome, {user.firstName}
                  </Button>
                  <Button onClick={handleBecomeInstructor} variant="outline" className="border-bjj-red text-bjj-red hover:bg-bjj-red hover:text-white">
                    Become an Instructor
                  </Button>
                  <Button onClick={handleSignOut} variant="ghost" size="icon" className="text-gray-600 hover:text-bjj-red">
                    <LogOut className="h-5 w-5" />
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/auth/signin">
                    <Button variant="outline" className="border-bjj-red text-bjj-red hover:bg-bjj-red hover:text-white">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button className="bg-bjj-red text-white hover:bg-red-700">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t bg-white">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navItems.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <button
                      className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                        isActiveRoute(item.path)
                          ? 'text-bjj-red bg-red-50'
                          : 'text-gray-700 hover:text-bjj-red hover:bg-gray-50'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </button>
                  </Link>
                ))}
                {user ? (
                  <>
                    <Link href="/chat">
                      <button 
                        className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-bjj-red hover:bg-gray-50"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <MessageCircle className="inline h-4 w-4 mr-2" />
                        Chat
                      </button>
                    </Link>
                    <div className="px-3 py-2 space-y-2">
                      <CountrySelector />
                      <p className="text-sm text-gray-600 mb-2">Welcome, {user.firstName}</p>
                      <Button onClick={handleBecomeInstructor} className="w-full bg-bjj-red text-white hover:bg-red-700 mb-2">
                        Become an Instructor
                      </Button>
                      <Button onClick={handleSignOut} variant="outline" className="w-full">
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="px-3 py-2 space-y-2">
                    <CountrySelector />
                    <Link href="/auth/signin">
                      <Button variant="outline" className="w-full border-bjj-red text-bjj-red hover:bg-bjj-red hover:text-white mb-2">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/auth/signup">
                      <Button className="w-full bg-bjj-red text-white hover:bg-red-700">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Global Booking Modal */}
      <BookingModal />
    </div>
  );
}
