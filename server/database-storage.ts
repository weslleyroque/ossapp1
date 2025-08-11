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
  type InsertEmailVerification,
  users,
  instructors,
  events,
  gear,
  bookings,
  messages,
  instructorApplications,
  userRatings,
  emailVerifications
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import type { IStorage } from "./storage";

export class DatabaseStorage implements IStorage {
  // Users & Authentication
  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async createUser(userData: InsertUser & { password?: string }): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        id: userData.id,
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: (userData.role || "student") as "student" | "instructor" | "admin",
      })
      .returning();
    return user;
  }

  // Instructor Applications
  async createInstructorApplication(application: InsertInstructorApplication): Promise<InstructorApplication> {
    const [app] = await db
      .insert(instructorApplications)
      .values({
        userId: application.userId,
        ibjjfNumber: application.ibjjfNumber,
        academy: application.academy,
        belt: application.belt,
        experience: application.experience,
        bio: application.bio,
        hourlyRate: application.hourlyRate,
        status: application.status || "pending",
      })
      .returning();
    return app;
  }

  async getInstructorApplicationsByUserId(userId: string): Promise<InstructorApplication[]> {
    return await db.select().from(instructorApplications).where(eq(instructorApplications.userId, userId));
  }

  async getInstructorApplicationById(id: string): Promise<InstructorApplication | undefined> {
    const [app] = await db.select().from(instructorApplications).where(eq(instructorApplications.id, id));
    return app;
  }

  async updateInstructorApplicationStatus(
    id: string, 
    status: "approved" | "rejected", 
    reviewedBy: string, 
    rejectionReason?: string
  ): Promise<InstructorApplication | undefined> {
    const [app] = await db
      .update(instructorApplications)
      .set({
        status,
        reviewedBy,
        reviewedAt: new Date(),
        rejectionReason,
      })
      .where(eq(instructorApplications.id, id))
      .returning();
    return app;
  }

  // Instructors
  async getAllInstructors(): Promise<Instructor[]> {
    return await db.select().from(instructors);
  }

  async getInstructorById(id: string): Promise<Instructor | undefined> {
    const [instructor] = await db.select().from(instructors).where(eq(instructors.id, id));
    return instructor;
  }

  async createInstructor(instructor: InsertInstructor): Promise<Instructor> {
    const [newInstructor] = await db
      .insert(instructors)
      .values({
        id: instructor.id,
        userId: instructor.userId,
        name: instructor.name,
        image: instructor.image,
        beltRank: instructor.beltRank,
        martialArts: instructor.martialArts,
        experience: instructor.experience,
        rating: instructor.rating,
        reviewCount: instructor.reviewCount,
        pricePerHour: instructor.pricePerHour,
        bio: instructor.bio,
        studentsCount: instructor.studentsCount,
        competitionsWon: instructor.competitionsWon,
        ibjjfNumber: instructor.ibjjfNumber,
        lessonTypes: instructor.lessonTypes,
        availability: instructor.availability,
      })
      .returning();
    return newInstructor;
  }

  async updateInstructor(id: string, updates: Partial<Instructor>): Promise<Instructor> {
    const [updatedInstructor] = await db
      .update(instructors)
      .set(updates)
      .where(eq(instructors.id, id))
      .returning();
    return updatedInstructor;
  }

  // Events
  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async getEventById(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }

  // Gear
  async getAllGear(): Promise<Gear[]> {
    return await db.select().from(gear);
  }

  async getGearById(id: string): Promise<Gear | undefined> {
    const [gearItem] = await db.select().from(gear).where(eq(gear.id, id));
    return gearItem;
  }

  async createGear(gearItem: InsertGear): Promise<Gear> {
    const [newGear] = await db.insert(gear).values(gearItem).returning();
    return newGear;
  }

  // Bookings
  async getAllBookings(): Promise<Booking[]> {
    return await db.select().from(bookings);
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async getBookingsByInstructor(instructorId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.instructorId, instructorId));
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const [booking] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return booking;
  }

  // Messages
  async getAllMessages(): Promise<Message[]> {
    return await db.select().from(messages);
  }

  async getMessagesByInstructor(instructorId: string): Promise<Message[]> {
    return await db.select().from(messages).where(eq(messages.instructorId, instructorId));
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  // User operations
  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // User rating operations
  async createUserRating(rating: InsertUserRating): Promise<UserRating> {
    const [newRating] = await db.insert(userRatings).values(rating).returning();
    return newRating;
  }

  async getUserRatings(userId: string): Promise<UserRating[]> {
    return await db.select().from(userRatings).where(eq(userRatings.ratedUserId, userId));
  }
  
  // Email verification operations
  async createEmailVerification(verification: InsertEmailVerification): Promise<EmailVerification> {
    const [newVerification] = await db.insert(emailVerifications).values(verification).returning();
    return newVerification;
  }

  async getEmailVerification(email: string, code: string): Promise<EmailVerification | undefined> {
    const verifications = await db
      .select()
      .from(emailVerifications)
      .where(eq(emailVerifications.email, email));
    
    const verification = verifications.find(v => 
      v.code === code && 
      !v.isUsed && 
      new Date(v.expiresAt) > new Date()
    );
    
    return verification;
  }

  async markEmailVerificationUsed(id: string): Promise<void> {
    await db
      .update(emailVerifications)
      .set({ isUsed: true })
      .where(eq(emailVerifications.id, id));
  }

  // Admin operations
  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async getAllInstructorApplications(): Promise<(InstructorApplication & { user: User })[]> {
    const applications = await db.select({
      application: instructorApplications,
      user: users
    })
    .from(instructorApplications)
    .innerJoin(users, eq(instructorApplications.userId, users.id));
    
    return applications.map(({ application, user }) => ({
      ...application,
      user
    }));
  }

  async approveInstructorApplication(applicationId: string): Promise<InstructorApplication> {
    const [updatedApplication] = await db
      .update(instructorApplications)
      .set({
        status: "approved",
        reviewedAt: new Date(),
      })
      .where(eq(instructorApplications.id, applicationId))
      .returning();

    // Update user role to instructor and mark instructor as verified
    if (updatedApplication) {
      await db
        .update(users)
        .set({ role: "instructor" })
        .where(eq(users.id, updatedApplication.userId));

      // Create instructor record with verified status
      await db
        .insert(instructors)
        .values({
          userId: updatedApplication.userId,
          name: `User ${updatedApplication.userId}`, // This should be updated with actual name
          image: "/api/placeholder/300/300",
          beltRank: updatedApplication.belt || "White Belt",
          martialArts: ["Brazilian Jiu-Jitsu"],
          experience: 1,
          rating: 5,
          reviewCount: 0,
          pricePerHour: updatedApplication.hourlyRate || 50,
          bio: updatedApplication.bio || "Professional BJJ instructor",
          studentsCount: 0,
          competitionsWon: 0,
          ibjjfNumber: updatedApplication.ibjjfNumber,
          lessonTypes: [
            { name: "Private Lesson", duration: 60, price: updatedApplication.hourlyRate || 50 }
          ],
          availability: [],
          isVerified: true
        })
        .onConflictDoUpdate({
          target: instructors.userId,
          set: {
            isVerified: true,
            ibjjfNumber: updatedApplication.ibjjfNumber
          }
        });
    }

    return updatedApplication;
  }

  async rejectInstructorApplication(applicationId: string): Promise<InstructorApplication> {
    const [updatedApplication] = await db
      .update(instructorApplications)
      .set({
        status: "rejected",
        reviewedAt: new Date(),
      })
      .where(eq(instructorApplications.id, applicationId))
      .returning();

    return updatedApplication;
  }

  async banUser(userId: string): Promise<User> {
    const [bannedUser] = await db
      .update(users)
      .set({ 
        // In a real app, you'd have a 'status' field
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return bannedUser;
  }

  async suspendUser(userId: string): Promise<User> {
    const [suspendedUser] = await db
      .update(users)
      .set({ 
        // In a real app, you'd have a 'status' field  
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return suspendedUser;
  }
}