// Mock data for the static website
const mockData = {
    instructors: [
        {
            id: "1",
            userId: null,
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
    ],

    events: [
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
        },
        {
            id: "3",
            title: "Women's Self Defense Seminar",
            description: "Comprehensive self-defense workshop specifically designed for women, covering practical techniques and situational awareness.",
            image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
            date: "2024-02-20",
            location: "Downtown Martial Arts Center",
            price: 75,
            category: "Workshop"
        }
    ],

    gear: [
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
        },
        {
            id: "3",
            name: "Training Gloves",
            description: "Durable MMA training gloves with excellent wrist support",
            image: "https://images.unsplash.com/photo-1583468732891-0df74e6e0dba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
            price: 89,
            category: "Equipment"
        }
    ],

    bookings: [
        {
            id: "1",
            instructorId: "1",
            instructorName: "Marcus Silva",
            studentId: "student1",
            studentName: "John Doe",
            lessonType: "Private Lesson",
            date: "2024-01-20",
            time: "14:00",
            price: 120,
            status: "Confirmed",
            createdAt: new Date().toISOString()
        },
        {
            id: "2",
            instructorId: "2",
            instructorName: "Ana Rodriguez",
            studentId: "student1",
            studentName: "John Doe",
            lessonType: "Self Defense",
            date: "2024-01-25",
            time: "18:00",
            price: 90,
            status: "Pending",
            createdAt: new Date().toISOString()
        }
    ]
};

// Country configuration
const countries = {
    US: { 
        name: "United States", 
        currency: "USD", 
        currencySymbol: "$", 
        locationLabel: "State",
        flag: "🇺🇸"
    },
    CA: { 
        name: "Canada", 
        currency: "CAD", 
        currencySymbol: "C$", 
        locationLabel: "Province",
        flag: "🇨🇦"
    },
    GB: { 
        name: "United Kingdom", 
        currency: "GBP", 
        currencySymbol: "£", 
        locationLabel: "County",
        flag: "🇬🇧"
    },
    AU: { 
        name: "Australia", 
        currency: "AUD", 
        currencySymbol: "A$", 
        locationLabel: "State",
        flag: "🇦🇺"
    },
    BR: { 
        name: "Brazil", 
        currency: "BRL", 
        currencySymbol: "R$", 
        locationLabel: "State",
        flag: "🇧🇷"
    },
    JP: { 
        name: "Japan", 
        currency: "JPY", 
        currencySymbol: "¥", 
        locationLabel: "Prefecture",
        flag: "🇯🇵"
    },
    DE: { 
        name: "Germany", 
        currency: "EUR", 
        currencySymbol: "€", 
        locationLabel: "State",
        flag: "🇩🇪"
    },
    FR: { 
        name: "France", 
        currency: "EUR", 
        currencySymbol: "€", 
        locationLabel: "Region",
        flag: "🇫🇷"
    },
    ES: { 
        name: "Spain", 
        currency: "EUR", 
        currencySymbol: "€", 
        locationLabel: "Province",
        flag: "🇪🇸"
    },
    IT: { 
        name: "Italy", 
        currency: "EUR", 
        currencySymbol: "€", 
        locationLabel: "Region",
        flag: "🇮🇹"
    },
    NL: { 
        name: "Netherlands", 
        currency: "EUR", 
        currencySymbol: "€", 
        locationLabel: "Province",
        flag: "🇳🇱"
    },
    SE: { 
        name: "Sweden", 
        currency: "SEK", 
        currencySymbol: "kr", 
        locationLabel: "County",
        flag: "🇸🇪"
    },
    NO: { 
        name: "Norway", 
        currency: "NOK", 
        currencySymbol: "kr", 
        locationLabel: "County",
        flag: "🇳🇴"
    }
};

// Belt rank colors
const beltRankColors = {
    "White Belt": "bg-gray-100 text-gray-800",
    "Blue Belt": "bg-blue-100 text-blue-800",
    "Purple Belt": "bg-purple-100 text-purple-800",
    "Brown Belt": "bg-yellow-100 text-yellow-800",
    "Black Belt": "bg-gray-900 text-white",
    "Coral Belt": "bg-red-100 text-red-800"
};

// Martial arts options
const martialArtsOptions = [
    "All Martial Arts",
    "Brazilian Jiu-Jitsu",
    "MMA",
    "Muay Thai",
    "Boxing",
    "Wrestling",
    "Judo",
    "Karate",
    "Taekwondo"
];