import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, json, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  role: varchar("role", { length: 20 }).$type<"student" | "instructor" | "admin">().default("student"),
  bio: text("bio"),
  profileImage: text("profile_image"),
  introVideo: text("intro_video"),
  isEmailVerified: boolean("is_email_verified").default(false),
  emailVerificationCode: varchar("email_verification_code", { length: 6 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Instructor applications table for IBJJF verification
export const instructorApplications = pgTable("instructor_applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  ibjjfNumber: varchar("ibjjf_number", { length: 50 }).notNull(),
  academy: varchar("academy", { length: 255 }),
  belt: varchar("belt", { length: 50 }),
  experience: text("experience"),
  bio: text("bio"),
  hourlyRate: integer("hourly_rate"),
  status: varchar("status", { length: 20 }).$type<"pending" | "approved" | "rejected">().default("pending"),
  submittedAt: timestamp("submitted_at").defaultNow(),
  reviewedAt: timestamp("reviewed_at"),
  reviewedBy: uuid("reviewed_by").references(() => users.id),
  rejectionReason: text("rejection_reason"),
});

export const instructors = pgTable("instructors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => users.id),
  name: text("name").notNull(),
  image: text("image").notNull(),
  beltRank: text("belt_rank").notNull(),
  martialArts: text("martial_arts").array().notNull(),
  experience: integer("experience").notNull(),
  rating: integer("rating").notNull(),
  reviewCount: integer("review_count").notNull(),
  pricePerHour: integer("price_per_hour").notNull(),
  bio: text("bio").notNull(),
  studentsCount: integer("students_count").notNull(),
  competitionsWon: integer("competitions_won").notNull(),
  ibjjfNumber: varchar("ibjjf_number", { length: 50 }).notNull(),
  lessonTypes: json("lesson_types").$type<LessonType[]>().notNull(),
  availability: json("availability").$type<AvailabilitySlot[]>().notNull(),
  isVerified: boolean("is_verified").default(false),
});

export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  date: text("date").notNull(),
  location: text("location").notNull(),
  price: integer("price").notNull(),
  category: text("category").notNull(),
});

export const gear = pgTable("gear", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  price: integer("price").notNull(),
  category: text("category").notNull(),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  instructorId: text("instructor_id").notNull(),
  instructorName: text("instructor_name").notNull(),
  studentId: uuid("student_id").references(() => users.id).notNull(),
  studentName: text("student_name").notNull(),
  lessonType: text("lesson_type").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  price: integer("price").notNull(),
  status: text("status").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  instructorId: text("instructor_id").notNull(),
  instructorName: text("instructor_name").notNull(),
  instructorImage: text("instructor_image").notNull(),
  studentId: uuid("student_id").references(() => users.id).notNull(),
  text: text("text").notNull(),
  sender: text("sender").notNull(), // 'instructor' or 'student'
  timestamp: text("timestamp").notNull(),
});

// User ratings table for instructor ratings
export const userRatings = pgTable("user_ratings", {
  id: uuid("id").primaryKey().defaultRandom(),
  raterId: uuid("rater_id").references(() => users.id).notNull(),
  ratedUserId: uuid("rated_user_id").references(() => users.id).notNull(),
  rating: integer("rating").notNull(), // 1-5 stars
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Email verification codes table
export const emailVerifications = pgTable("email_verifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull(),
  code: varchar("code", { length: 6 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  isUsed: boolean("is_used").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export type LessonType = {
  name: string;
  description: string;
  price: number;
};

export type AvailabilitySlot = {
  date: string;
  times: string[];
};

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertInstructorApplicationSchema = createInsertSchema(instructorApplications).omit({
  id: true,
  submittedAt: true,
  reviewedAt: true,
  reviewedBy: true,
});

export const insertInstructorSchema = createInsertSchema(instructors);
export const insertEventSchema = createInsertSchema(events);
export const insertGearSchema = createInsertSchema(gear);
export const insertBookingSchema = createInsertSchema(bookings);
export const insertMessageSchema = createInsertSchema(messages);
export const insertUserRatingSchema = createInsertSchema(userRatings).omit({
  id: true,
  createdAt: true,
});
export const insertEmailVerificationSchema = createInsertSchema(emailVerifications).omit({
  id: true,
  createdAt: true,
});

// Select types
export type User = typeof users.$inferSelect;
export type InstructorApplication = typeof instructorApplications.$inferSelect;
export type Instructor = typeof instructors.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Gear = typeof gear.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type UserRating = typeof userRatings.$inferSelect;
export type EmailVerification = typeof emailVerifications.$inferSelect;

// Insert types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertInstructorApplication = z.infer<typeof insertInstructorApplicationSchema>;
export type InsertInstructor = z.infer<typeof insertInstructorSchema>;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type InsertGear = z.infer<typeof insertGearSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type InsertUserRating = z.infer<typeof insertUserRatingSchema>;
export type InsertEmailVerification = z.infer<typeof insertEmailVerificationSchema>;

// Auth schemas for forms
export const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  verificationCode: z.string().length(6, "Verification code must be 6 digits"),
});

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const instructorApplicationFormSchema = z.object({
  ibjjfNumber: z.string().min(1, "IBJJF number is required"),
  academy: z.string().optional(), // Made optional
  belt: z.string().min(1, "Belt rank is required"),
  experience: z.string().min(10, "Please provide more details about your experience"),
  bio: z.string().min(20, "Please provide a detailed bio"),
});

export const userProfileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  bio: z.string().optional(),
  profileImage: z.string().optional(),
});

export const userRatingSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

export const emailVerificationRequestSchema = z.object({
  email: z.string().email(),
});

export type SignUpForm = z.infer<typeof signUpSchema>;
export type SignInForm = z.infer<typeof signInSchema>;
export type InstructorApplicationForm = z.infer<typeof instructorApplicationFormSchema>;
export type UserProfileForm = z.infer<typeof userProfileSchema>;
export type UserRatingForm = z.infer<typeof userRatingSchema>;
export type EmailVerificationRequest = z.infer<typeof emailVerificationRequestSchema>;
