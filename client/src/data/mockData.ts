// This file contains mock data that would normally come from the API
// but is included here for immediate testing and development purposes

export const featuredInstructorIds = ["1", "2", "3"];

export const mockAvailabilityData = {
  "2024-12-10": ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"],
  "2024-12-11": ["10:00 AM", "1:00 PM", "3:00 PM"],
  "2024-12-12": ["9:00 AM", "2:00 PM", "5:00 PM"],
  "2024-12-13": ["8:00 AM", "12:00 PM", "4:00 PM"],
  "2024-12-14": ["10:00 AM", "2:00 PM", "6:00 PM"],
  "2024-12-15": ["9:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"]
};

export const bundleDiscounts = [
  { lessons: 1, discount: 0, label: "Single Lesson" },
  { lessons: 5, discount: 10, label: "5 Lesson Bundle (10% off)" },
  { lessons: 10, discount: 20, label: "10 Lesson Bundle (20% off)" }
];

export const martialArtsOptions = [
  "All Martial Arts",
  "Brazilian Jiu-Jitsu",
  "MMA",
  "Muay Thai",
  "Boxing",
  "Karate",
  "Judo",
  "Taekwondo"
];

export const getPriceRangeOptions = (currency: string) => [
  "Any Price",
  `${currency}25-50`,
  `${currency}50-75`, 
  `${currency}75-100`,
  `${currency}100+`
];

export const priceRangeOptions = getPriceRangeOptions('$');

export const beltRankColors = {
  "White Belt": "bg-gray-100 text-gray-800",
  "Blue Belt": "bg-blue-500 text-white",
  "Purple Belt": "bg-purple-500 text-white",
  "Brown Belt": "bg-amber-700 text-white",
  "Black Belt": "bg-black text-white",
  "Pro Fighter": "bg-yellow-600 text-white"
};

export const lessonStatusColors = {
  "Confirmed": "bg-green-100 text-green-800",
  "Pending": "bg-yellow-100 text-yellow-800",
  "Cancelled": "bg-red-100 text-red-800",
  "Completed": "bg-blue-100 text-blue-800"
};
