import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PizzaCard, Pizza } from "@/components/PizzaCard";
import { Cart, CartItem } from "@/components/Cart";
import { CheckoutForm } from "@/components/CheckoutForm";
import { apiService } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Load pizzas from backend on component mount
  useEffect(() => {
    const loadPizzas = async () => {
      try {
        setLoading(true);
        const pizzasData = await apiService.getPizzas();
        setPizzas(pizzasData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load pizzas');
        toast({
          title: "Error",
          description: "Failed to load pizza menu. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadPizzas();
  }, [toast]);

  const addToCart = (pizza: Pizza) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === pizza.id);
      if (existing) {
        return prev.map((item) =>
          item.id === pizza.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...pizza, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckout(true);
  };

  const handleOrderComplete = async (customerInfo: any) => {
    try {
      const order = await apiService.createOrder(cartItems, customerInfo);
      
      toast({
        title: "Order Placed Successfully!",
        description: `Order #${order.id} has been placed. Estimated delivery: ${new Date(order.estimatedDelivery).toLocaleTimeString()}`,
      });
      
      setCartItems([]);
      setIsCheckout(false);
    } catch (err) {
      toast({
        title: "Order Failed",
        description: err instanceof Error ? err.message : "Failed to place order. Please try again.",
        variant: "destructive",
      });
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (isCheckout) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
        <CheckoutForm items={cartItems} onOrderComplete={handleOrderComplete} />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Loading delicious pizzas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Oops!</h2>
          <p className="text-lg text-muted-foreground mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <Hero />
      
      <section id="menu" className="container py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground">Our Menu</h2>
          <p className="text-lg text-muted-foreground">
            Handcrafted pizzas made with premium ingredients
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} onAddToCart={addToCart} />
          ))}
        </div>
      </section>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default Index;
