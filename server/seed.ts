import { db } from "./db";
import { instructors, events, gear } from "@shared/schema";

export async function seedDatabase() {
  try {
    console.log("Seeding database...");
    
    // Seed instructors without user foreign keys for now
    const instructorData = [
      {
        id: "1",
        userId: null, // Will be linked later when instructor accounts are created
        name: "Marcus Silva",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        beltRank: "Black Belt",
        martialArts: ["Brazilian Jiu-Jitsu"],
        experience: 12,
        rating: 5,
        reviewCount: 47,
        pricePerHour: 120,
        bio: "Marcus is a 3rd degree black belt under Rickson Gracie with over 12 years of teaching experience. He specializes in technical fundamentals and competition preparation.",
        studentsCount: 150,
        competitionsWon: 23,
        ibjjfNumber: "123456789",
        lessonTypes: [
          { name: "Fundamentals", description: "Basic techniques and positions", price: 120 },
          { name: "Competition Training", description: "Advanced techniques for competition", price: 150 },
          { name: "Private Lesson", description: "One-on-one focused training", price: 200 }
        ],
        availability: [
          { date: "2024-01-15", times: ["09:00", "11:00", "14:00", "16:00"] },
          { date: "2024-01-16", times: ["10:00", "15:00", "17:00"] }
        ],
        isVerified: true
      },
      {
        id: "2",
        userId: null,
        name: "Ana Rodriguez", 
        image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        beltRank: "Brown Belt",
        martialArts: ["Brazilian Jiu-Jitsu", "MMA"],
        experience: 8,
        rating: 5,
        reviewCount: 32,
        pricePerHour: 100,
        bio: "Ana is a brown belt competitor with extensive MMA background. She focuses on practical self-defense and women's BJJ classes.",
        studentsCount: 85,
        competitionsWon: 15,
        ibjjfNumber: "987654321",
        lessonTypes: [
          { name: "Women's BJJ", description: "Classes focused on women's techniques", price: 100 },
          { name: "Self Defense", description: "Practical self-defense applications", price: 90 },
          { name: "MMA Integration", description: "BJJ for mixed martial arts", price: 110 }
        ],
        availability: [
          { date: "2024-01-15", times: ["08:00", "10:00", "18:00"] },
          { date: "2024-01-17", times: ["09:00", "11:00", "16:00"] }
        ],
        isVerified: true
      },
      {
        id: "3",
        userId: null,
        name: "Diego Santos",
        image: "https://images.unsplash.com/photo-1583468732891-0df74e6e0dba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
        beltRank: "Black Belt",
        martialArts: ["Brazilian Jiu-Jitsu"],
        experience: 15,
        rating: 5,
        reviewCount: 68,
        pricePerHour: 130,
        bio: "Diego is a 2nd degree black belt with world championship experience. He specializes in guard work and submission chains.",
        studentsCount: 200,
        competitionsWon: 31,
        ibjjfNumber: "456789123",
        lessonTypes: [
          { name: "Guard Development", description: "Advanced guard techniques", price: 130 },
          { name: "Submission Chains", description: "Flow between submissions", price: 140 },
          { name: "Competition Prep", description: "World-level competition training", price: 160 }
        ],
        availability: [
          { date: "2024-01-16", times: ["07:00", "09:00", "13:00", "15:00"] },
          { date: "2024-01-18", times: ["08:00", "10:00", "14:00"] }
        ],
        isVerified: true
      }
    ];

    // Insert instructors
    for (const instructor of instructorData) {
      await db.insert(instructors)
        .values(instructor)
        .onConflictDoNothing();
    }

    // Seed events
    const eventData = [
      {
        id: "1",
        title: "West Coast BJJ Championship",
        description: "Annual regional championship featuring competitors from top academies across the West Coast.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
        date: "2024-03-15",
        location: "Los Angeles Convention Center",
        price: 85,
        category: "Competition"
      },
      {
        id: "2",
        title: "Fundamentals Workshop",
        description: "Intensive weekend workshop covering essential BJJ fundamentals for white and blue belts.",
        image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
        date: "2024-02-10",
        location: "Gracie Academy",
        price: 120,
        category: "Seminar"
      }
    ];

    for (const event of eventData) {
      await db.insert(events)
        .values(event)
        .onConflictDoNothing();
    }

    // Seed gear
    const gearData = [
      {
        id: "1",
        name: "Premium BJJ Gi",
        description: "High-quality cotton gi perfect for training and competition",
        image: "https://images.unsplash.com/photo-1583468732891-0df74e6e0dba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
        price: 149,
        category: "Apparel"
      },
      {
        id: "2",
        name: "Competition Shorts",
        description: "Lightweight shorts designed for grappling and MMA training",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
        price: 79,
        category: "Apparel"
      }
    ];

    for (const gearItem of gearData) {
      await db.insert(gear)
        .values(gearItem)
        .onConflictDoNothing();
    }

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}