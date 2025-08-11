import { useQuery } from "@tanstack/react-query";
import { ShoppingCart, Star, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import GearCard from "@/components/GearCard";
import type { Gear } from "@shared/schema";

export default function Sponsorship() {
  const { data: gear, isLoading } = useQuery<Gear[]>({
    queryKey: ['/api/gear'],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Premium Gear & Equipment</h1>
        <p className="text-xl text-gray-600">Get the best martial arts equipment from our trusted partners</p>
      </div>

      {/* Gear Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
              <div className="w-full h-48 bg-gray-200"></div>
              <div className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-12 bg-gray-200 rounded mb-3"></div>
                <div className="flex justify-between items-center">
                  <div className="h-6 w-16 bg-gray-200 rounded"></div>
                  <div className="h-8 w-20 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : gear && gear.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {gear.map((item) => (
            <GearCard key={item.id} gear={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 mb-12">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">No gear available</h3>
          <p className="text-gray-600">Check back soon for premium martial arts equipment.</p>
        </div>
      )}

      {/* Special Offers */}
      <div className="bg-bjj-red text-white rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-4">OSS! Member Exclusive</h3>
        <p className="text-xl mb-6">Get 15% off all gear purchases when you book 5+ lessons</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-white text-bjj-red px-8 py-3 font-semibold hover:bg-gray-100 transition-colors">
            Learn More
          </Button>
          <Button variant="outline" className="border-white text-white px-8 py-3 font-semibold hover:bg-white hover:text-bjj-red transition-colors">
            View All Deals
          </Button>
        </div>
      </div>

      {/* Additional Benefits */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card>
          <CardHeader className="text-center">
            <ShoppingCart className="h-12 w-12 text-bjj-red mx-auto mb-2" />
            <CardTitle>Free Shipping</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-gray-600">
              Free shipping on all orders over $100. Get your gear delivered fast and safe.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <Star className="h-12 w-12 text-bjj-red mx-auto mb-2" />
            <CardTitle>Quality Guarantee</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-gray-600">
              All equipment is tested and approved by professional fighters and coaches.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <Package className="h-12 w-12 text-bjj-red mx-auto mb-2" />
            <CardTitle>Easy Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-gray-600">
              30-day return policy with hassle-free exchanges and full refunds.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
