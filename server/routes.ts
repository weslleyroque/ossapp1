import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import { signUpSchema, signInSchema, instructorApplicationFormSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = signUpSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User with this email already exists" });
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...validatedData,
        hashedPassword
      });
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      console.error("Signup error:", error);
      res.status(400).json({ message: "Invalid registration data" });
    }
  });

  app.post("/api/auth/signin", async (req, res) => {
    try {
      const validatedData = signInSchema.parse(req.body);
      
      // Find user
      const user = await storage.getUserByEmail(validatedData.email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Check password
      const validPassword = await bcrypt.compare(validatedData.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.status(200).json(userWithoutPassword);
    } catch (error) {
      console.error("Signin error:", error);
      res.status(400).json({ message: "Invalid login data" });
    }
  });

  app.post("/api/instructor-applications", async (req, res) => {
    try {
      const validatedData = instructorApplicationFormSchema.parse(req.body);
      const userId = req.headers['user-id'] as string; // Simple auth for now
      
      if (!userId) {
        return res.status(401).json({ message: "Authentication required" });
      }
      
      // Check if user has pending application
      const existingApplications = await storage.getInstructorApplicationsByUserId(userId);
      const pendingApplication = existingApplications.find(app => app.status === "pending");
      if (pendingApplication) {
        return res.status(400).json({ message: "You already have a pending instructor application" });
      }
      
      // Create application
      const application = await storage.createInstructorApplication({
        userId,
        ...validatedData
      });
      
      res.status(201).json(application);
    } catch (error) {
      console.error("Instructor application error:", error);
      res.status(400).json({ message: "Invalid application data" });
    }
  });

  // Instructors routes
  app.get("/api/instructors", async (req, res) => {
    try {
      const instructors = await storage.getAllInstructors();
      res.json(instructors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instructors" });
    }
  });

  app.get("/api/instructors/:id", async (req, res) => {
    try {
      const instructor = await storage.getInstructorById(req.params.id);
      if (!instructor) {
        return res.status(404).json({ error: "Instructor not found" });
      }
      res.json(instructor);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instructor" });
    }
  });

  // Events routes
  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getAllEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.getEventById(req.params.id);
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch event" });
    }
  });

  // Gear routes
  app.get("/api/gear", async (req, res) => {
    try {
      const gear = await storage.getAllGear();
      res.json(gear);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch gear" });
    }
  });

  // Admin routes
  app.get("/api/admin/users", async (req, res) => {
    try {
      const allUsers = await storage.getAllUsers();
      // Remove passwords from response
      const usersWithoutPasswords = allUsers.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.get("/api/admin/instructor-applications", async (req, res) => {
    try {
      const applications = await storage.getAllInstructorApplications();
      res.json(applications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  app.post("/api/admin/instructor-applications/:id/approve", async (req, res) => {
    try {
      const application = await storage.approveInstructorApplication(req.params.id);
      res.json(application);
    } catch (error) {
      console.error("Error approving application:", error);
      res.status(500).json({ error: "Failed to approve application" });
    }
  });

  app.post("/api/admin/instructor-applications/:id/reject", async (req, res) => {
    try {
      const application = await storage.rejectInstructorApplication(req.params.id);
      res.json(application);
    } catch (error) {
      console.error("Error rejecting application:", error);
      res.status(500).json({ error: "Failed to reject application" });
    }
  });

  app.put("/api/admin/users/:id/ban", async (req, res) => {
    try {
      const user = await storage.banUser(req.params.id);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to ban user" });
    }
  });

  app.put("/api/admin/users/:id/suspend", async (req, res) => {
    try {
      const user = await storage.suspendUser(req.params.id);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to suspend user" });
    }
  });

  app.post("/api/admin/events", async (req, res) => {
    try {
      const event = await storage.createEvent(req.body);
      res.status(201).json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(400).json({ error: "Failed to create event" });
    }
  });

  // Bookings routes
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const booking = await storage.createBooking(req.body);
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  app.patch("/api/bookings/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      const booking = await storage.updateBookingStatus(req.params.id, status);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to update booking status" });
    }
  });

  // Instructor settings routes
  app.get("/api/instructors/me", async (req, res) => {
    try {
      // For now, get current user's instructor profile - would need actual authentication
      const instructors = await storage.getAllInstructors();
      const instructor = instructors[0]; // Temp: using first instructor
      
      if (!instructor) {
        return res.status(404).json({ error: "Instructor profile not found" });
      }
      res.json(instructor);
    } catch (error) {
      console.error("Error fetching instructor profile:", error);
      res.status(500).json({ error: "Failed to fetch instructor profile" });
    }
  });

  app.put("/api/instructors/me/rate", async (req, res) => {
    try {
      const { pricePerHour } = req.body;
      
      if (!pricePerHour || pricePerHour <= 0) {
        return res.status(400).json({ error: "Valid hourly rate is required" });
      }
      
      // For now, update the first instructor - would need actual authentication
      const instructors = await storage.getAllInstructors();
      const instructor = instructors[0];
      
      if (!instructor) {
        return res.status(404).json({ error: "Instructor profile not found" });
      }

      const updatedInstructor = await storage.updateInstructor(instructor.id, {
        pricePerHour: parseInt(pricePerHour)
      });
      
      res.json(updatedInstructor);
    } catch (error) {
      console.error("Error updating hourly rate:", error);
      res.status(500).json({ error: "Failed to update hourly rate" });
    }
  });

  app.put("/api/instructors/me/bio", async (req, res) => {
    try {
      const { bio } = req.body;
      
      if (!bio || !bio.trim()) {
        return res.status(400).json({ error: "Bio is required" });
      }
      
      // For now, update the first instructor - would need actual authentication
      const instructors = await storage.getAllInstructors();
      const instructor = instructors[0];
      
      if (!instructor) {
        return res.status(404).json({ error: "Instructor profile not found" });
      }

      const updatedInstructor = await storage.updateInstructor(instructor.id, {
        bio: bio.trim()
      });
      
      res.json(updatedInstructor);
    } catch (error) {
      console.error("Error updating bio:", error);
      res.status(500).json({ error: "Failed to update bio" });
    }
  });

  // User profile routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      // Don't send password in response
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const { firstName, lastName, bio, profileImage, introVideo } = req.body;
      const updatedUser = await storage.updateUser(req.params.id, {
        firstName,
        lastName,
        bio,
        profileImage,
        introVideo,
      });
      // Don't send password in response
      const { password, ...userWithoutPassword } = updatedUser;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  // User ratings routes
  app.get("/api/users/:id/ratings", async (req, res) => {
    try {
      const ratings = await storage.getUserRatings(req.params.id);
      res.json(ratings);
    } catch (error) {
      console.error("Error fetching user ratings:", error);
      res.status(500).json({ error: "Failed to fetch user ratings" });
    }
  });

  app.post("/api/users/:id/ratings", async (req, res) => {
    try {
      const { rating, comment, raterId } = req.body;
      if (!raterId) {
        return res.status(400).json({ error: "Rater ID is required" });
      }
      
      const newRating = await storage.createUserRating({
        raterId,
        ratedUserId: req.params.id,
        rating,
        comment,
      });
      res.json(newRating);
    } catch (error) {
      console.error("Error creating rating:", error);
      res.status(500).json({ error: "Failed to create rating" });
    }
  });

  // Email verification routes
  app.post("/api/email/send-verification", async (req, res) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }

      // Generate 6-digit code
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

      await storage.createEmailVerification({
        email,
        code,
        expiresAt,
        isUsed: false,
      });

      // In a real app, you would send the email here using SendGrid or similar
      // For development, we'll just log it
      console.log(`Verification code for ${email}: ${code}`);
      
      res.json({ message: "Verification code sent" });
    } catch (error) {
      console.error("Error sending verification:", error);
      res.status(500).json({ error: "Failed to send verification code" });
    }
  });

  app.post("/api/email/verify", async (req, res) => {
    try {
      const { email, code } = req.body;
      if (!email || !code) {
        return res.status(400).json({ error: "Email and code are required" });
      }

      const verification = await storage.getEmailVerification(email, code);
      if (!verification) {
        return res.status(400).json({ error: "Invalid verification code" });
      }

      if (new Date() > new Date(verification.expiresAt)) {
        return res.status(400).json({ error: "Verification code expired" });
      }

      await storage.markEmailVerificationUsed(verification.id);
      res.json({ message: "Email verified successfully" });
    } catch (error) {
      console.error("Error verifying email:", error);
      res.status(500).json({ error: "Failed to verify email" });
    }
  });

  // Messages routes
  app.get("/api/messages", async (req, res) => {
    try {
      const { instructorId } = req.query;
      if (instructorId) {
        const messages = await storage.getMessagesByInstructor(instructorId as string);
        res.json(messages);
      } else {
        const messages = await storage.getAllMessages();
        res.json(messages);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const message = await storage.createMessage(req.body);
      res.json(message);
    } catch (error) {
      res.status(500).json({ error: "Failed to create message" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
