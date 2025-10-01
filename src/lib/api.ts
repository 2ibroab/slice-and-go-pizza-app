const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-url.railway.app/api'  // Replace with your deployed backend URL
  : 'http://localhost:3001/api';

export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem extends Pizza {
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: number;
  items: CartItem[];
  customerInfo: CustomerInfo;
  total: number;
  status: string;
  createdAt: string;
  estimatedDelivery: string;
}

class ApiService {
  // Pizza endpoints
  async getPizzas(): Promise<Pizza[]> {
    const response = await fetch(`${API_BASE_URL}/pizzas`);
    if (!response.ok) {
      throw new Error('Failed to fetch pizzas');
    }
    return response.json();
  }

  async getPizza(id: number): Promise<Pizza> {
    const response = await fetch(`${API_BASE_URL}/pizzas/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch pizza');
    }
    return response.json();
  }

  // Order endpoints
  async createOrder(items: CartItem[], customerInfo: CustomerInfo): Promise<Order> {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ items, customerInfo }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create order');
    }

    return response.json();
  }

  async getOrders(): Promise<Order[]> {
    const response = await fetch(`${API_BASE_URL}/orders`);
    if (!response.ok) {
      throw new Error('Failed to fetch orders');
    }
    return response.json();
  }

  async getOrder(id: number): Promise<Order> {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch order');
    }
    return response.json();
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string; uptime: number }> {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Backend is not responding');
    }
    return response.json();
  }
}

export const apiService = new ApiService();
