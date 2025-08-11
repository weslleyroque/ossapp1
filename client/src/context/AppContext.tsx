import { createContext, useContext, useState, ReactNode } from "react";
import type { Booking, Message } from "@shared/schema";

interface BookingFormData {
  instructorId: string;
  instructorName: string;
  lessonType: string;
  date: string;
  time: string;
  price: number;
}

interface AppContextType {
  // Booking state
  isBookingModalOpen: boolean;
  bookingData: BookingFormData | null;
  openBookingModal: (data: BookingFormData) => void;
  closeBookingModal: () => void;
  
  // Dashboard state
  dashboardView: 'student' | 'instructor';
  setDashboardView: (view: 'student' | 'instructor') => void;
  
  // Search state
  searchFilters: {
    martialArt: string;
    location: string;
    minPrice?: number;
  maxPrice?: number;
  };
  setSearchFilters: (filters: any) => void;
  
  // Chat state
  selectedInstructorForChat: string | null;
  setSelectedInstructorForChat: (instructorId: string | null) => void;
  
  // Messages state
  messages: Message[];
  addMessage: (message: Message) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState<BookingFormData | null>(null);
  const [dashboardView, setDashboardView] = useState<'student' | 'instructor'>('student');
  const [selectedInstructorForChat, setSelectedInstructorForChat] = useState<string | null>('1');
  const [messages, setMessages] = useState<Message[]>([]);
  
  const [searchFilters, setSearchFilters] = useState({
    martialArt: '',
    location: '',
    minPrice: undefined,
    maxPrice: undefined
  });

  const openBookingModal = (data: BookingFormData) => {
    setBookingData(data);
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
    setBookingData(null);
  };

  const addMessage = (message: Message) => {
    setMessages(prev => [...prev, message]);
  };

  const value: AppContextType = {
    isBookingModalOpen,
    bookingData,
    openBookingModal,
    closeBookingModal,
    dashboardView,
    setDashboardView,
    searchFilters,
    setSearchFilters,
    selectedInstructorForChat,
    setSelectedInstructorForChat,
    messages,
    addMessage
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
