import { Link } from "wouter";
import { Star, Badge, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge as UIBadge } from "@/components/ui/badge";
import { beltRankColors } from "@/data/mockData";
import type { Instructor } from "@shared/schema";

interface InstructorCardProps {
  instructor: Instructor;
}

export default function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer card-hover">
      <Link href={`/instructor/${instructor.id}`}>
        <div className="block">
          <img 
            src={instructor.image}
            alt={`${instructor.name} - Martial arts instructor`}
            className="w-full h-48 object-cover"
          />
          <CardContent className="p-6">
            <div className="flex items-center mb-2">
              <h4 className="text-xl font-bold">{instructor.name}</h4>
              <span className={`ml-2 text-xs px-2 py-1 rounded ${
                beltRankColors[instructor.beltRank as keyof typeof beltRankColors] || 'bg-gray-100 text-gray-800'
              }`}>
                {instructor.beltRank}
              </span>
              {instructor.isVerified && (
                <UIBadge variant="secondary" className="ml-2 bg-green-100 text-green-800 border-green-200">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </UIBadge>
              )}
            </div>
            <p className="text-gray-600 mb-2">
              {instructor.martialArts.join(', ')} • {instructor.experience} years experience
            </p>
            <div className="flex items-center justify-between mb-2">
              <div className="flex text-yellow-400">
                {[...Array(instructor.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
                <span className="ml-2 text-gray-600 text-sm">({instructor.reviewCount})</span>
              </div>
              <div className="flex items-center text-xs text-green-600">
                <Badge className="h-3 w-3 mr-1" />
                <span className="font-mono font-medium">{instructor.ibjjfNumber}</span>
              </div>
            </div>
            {instructor.isVerified && (
              <div className="text-xs text-green-600 mb-4">✓ IBJJF Verified Instructor</div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-bjj-red">${instructor.pricePerHour}/hr</span>
              <Button className="bg-bjj-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                View Profile
              </Button>
            </div>
          </CardContent>
        </div>
      </Link>
    </Card>
  );
}
