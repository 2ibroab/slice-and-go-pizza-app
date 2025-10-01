import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import margheritaImg from "@/assets/margherita.jpg";
import pepperoniImg from "@/assets/pepperoni.jpg";
import veggieImg from "@/assets/veggie.jpg";
import bbqChickenImg from "@/assets/bbq-chicken.jpg";

export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface PizzaCardProps {
  pizza: Pizza;
  onAddToCart: (pizza: Pizza) => void;
}

// Helper function to get the correct image source
const getImageSrc = (pizza: Pizza): string => {
  // If it's a local image path, use the imported image
  if (pizza.image.includes('/api/images/')) {
    const imageMap: { [key: string]: string } = {
      '/api/images/margherita.jpg': margheritaImg,
      '/api/images/pepperoni.jpg': pepperoniImg,
      '/api/images/veggie.jpg': veggieImg,
      '/api/images/bbq-chicken.jpg': bbqChickenImg,
    };
    return imageMap[pizza.image] || margheritaImg;
  }
  // Otherwise, use the image URL as-is
  return pizza.image;
};

export const PizzaCard = ({ pizza, onAddToCart }: PizzaCardProps) => {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-64 overflow-hidden">
        <img
          src={getImageSrc(pizza)}
          alt={pizza.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="mb-2 text-xl font-bold text-foreground">{pizza.name}</h3>
        <p className="mb-4 text-sm text-muted-foreground">{pizza.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${pizza.price.toFixed(2)}</span>
          <Button
            onClick={() => onAddToCart(pizza)}
            size="sm"
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
