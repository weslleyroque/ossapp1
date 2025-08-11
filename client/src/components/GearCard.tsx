import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Gear } from "@shared/schema";

interface GearCardProps {
  gear: Gear;
}

export default function GearCard({ gear }: GearCardProps) {
  const { toast } = useToast();

  const handleShopNow = () => {
    // Mock shop functionality - in a real app this would integrate with e-commerce
    toast({
      title: "Added to Cart!",
      description: `${gear.name} has been added to your cart. You would be redirected to checkout.`,
    });
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow card-hover">
      <img 
        src={gear.image}
        alt={gear.name}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-4">
        <h4 className="font-bold mb-2">{gear.name}</h4>
        <p className="text-gray-600 text-sm mb-3">{gear.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-bjj-red">${gear.price}</span>
          <Button 
            onClick={handleShopNow}
            className="bg-bjj-red text-white px-4 py-2 rounded hover:bg-red-700 transition-colors flex items-center"
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Shop Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
