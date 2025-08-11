import { 
  type Instructor, 
  type Event, 
  type Gear, 
  type Booking, 
  type Message,
  type User,
  type InstructorApplication,
  type UserRating,
  type EmailVerification,
  type InsertInstructor, 
  type InsertEvent, 
  type InsertGear, 
  type InsertBooking, 
  type InsertMessage,
  type InsertUser,
  type InsertInstructorApplication,
  type InsertUserRating,
  type InsertEmailVerification
} from "@shared/schema";
import { DatabaseStorage } from './database-storage';

export interface IStorage {
  // Users & Authentication
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserById(id: string): Promise<User | undefined>;
  createUser(user: InsertUser & { hashedPassword: string }): Promise<User>;
  
  // Instructor Applications
  createInstructorApplication(application: InsertInstructorApplication): Promise<InstructorApplication>;
  getInstructorApplicationsByUserId(userId: string): Promise<InstructorApplication[]>;
  getInstructorApplicationById(id: string): Promise<InstructorApplication | undefined>;
  getAllInstructorApplications(): Promise<(InstructorApplication & { user: User })[]>;
  updateInstructorApplicationStatus(id: string, status: "approved" | "rejected", reviewedBy: string, rejectionReason?: string): Promise<InstructorApplication | undefined>;
  
  // Instructors
  getAllInstructors(): Promise<Instructor[]>;
  getInstructorById(id: string): Promise<Instructor | undefined>;
  createInstructor(instructor: InsertInstructor): Promise<Instructor>;
  updateInstructor(id: string, updates: Partial<Instructor>): Promise<Instructor>;
  
  // Events
  getAllEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  
  // Gear
  getAllGear(): Promise<Gear[]>;
  getGearById(id: string): Promise<Gear | undefined>;
  createGear(gear: InsertGear): Promise<Gear>;
  
  // Bookings
  getAllBookings(): Promise<Booking[]>;
  getBookingById(id: string): Promise<Booking | undefined>;
  getBookingsByInstructor(instructorId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
  
  // Messages
  getAllMessages(): Promise<Message[]>;
  getMessagesByInstructor(instructorId: string): Promise<Message[]>;

  // User operations
  updateUser(id: string, updates: Partial<User>): Promise<User>;

  // User rating operations
  createUserRating(rating: any): Promise<any>;
  getUserRatings(userId: string): Promise<any[]>;
  
  // Email verification operations
  createEmailVerification(verification: any): Promise<any>;
  getEmailVerification(email: string, code: string): Promise<any>;
  markEmailVerificationUsed(id: string): Promise<void>;
  createMessage(message: InsertMessage): Promise<Message>;
}

// Use database storage as the main storage implementation
export const storage: IStorage = new DatabaseStorage();