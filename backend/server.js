const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data storage (in production, use a database)
let pizzas = [
  {
    id: 1,
    name: "Margherita",
    description: "Fresh mozzarella, tomato sauce, and basil",
    price: 12.99,
    image: "/api/images/margherita.jpg"
  },
  {
    id: 2,
    name: "Pepperoni",
    description: "Classic pepperoni with mozzarella and tomato sauce",
    price: 14.99,
    image: "/api/images/pepperoni.jpg"
  },
  {
    id: 3,
    name: "Veggie Supreme",
    description: "Bell peppers, mushrooms, olives, onions, and cheese",
    price: 13.99,
    image: "/api/images/veggie.jpg"
  },
  {
    id: 4,
    name: "BBQ Chicken",
    description: "Grilled chicken, red onions, cilantro, and BBQ sauce",
    price: 15.99,
    image: "/api/images/bbq-chicken.jpg"
  }
];

let orders = [];
let orderIdCounter = 1;

// Routes

// Get all pizzas
app.get('/api/pizzas', (req, res) => {
  res.json(pizzas);
});

// Get pizza by ID
app.get('/api/pizzas/:id', (req, res) => {
  const pizza = pizzas.find(p => p.id === parseInt(req.params.id));
  if (!pizza) {
    return res.status(404).json({ error: 'Pizza not found' });
  }
  res.json(pizza);
});

// Create new pizza (admin endpoint)
app.post('/api/pizzas', (req, res) => {
  const { name, description, price, image } = req.body;
  
  if (!name || !description || !price) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newPizza = {
    id: pizzas.length + 1,
    name,
    description,
    price: parseFloat(price),
    image: image || '/api/images/default.jpg'
  };

  pizzas.push(newPizza);
  res.status(201).json(newPizza);
});

// Place an order
app.post('/api/orders', (req, res) => {
  const { items, customerInfo } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain items' });
  }

  if (!customerInfo || !customerInfo.name || !customerInfo.phone || !customerInfo.address) {
    return res.status(400).json({ error: 'Missing customer information' });
  }

  // Calculate total
  const total = items.reduce((sum, item) => {
    const pizza = pizzas.find(p => p.id === item.id);
    return sum + (pizza ? pizza.price * item.quantity : 0);
  }, 0);

  const order = {
    id: orderIdCounter++,
    items: items.map(item => {
      const pizza = pizzas.find(p => p.id === item.id);
      return {
        ...item,
        name: pizza ? pizza.name : 'Unknown Pizza',
        price: pizza ? pizza.price : 0
      };
    }),
    customerInfo,
    total: parseFloat(total.toFixed(2)),
    status: 'pending',
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30 minutes
  };

  orders.push(order);
  res.status(201).json(order);
});

// Get all orders (admin endpoint)
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

// Update order status (admin endpoint)
app.patch('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const order = orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const validStatuses = ['pending', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();
  
  res.json(order);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🍕 Slice & Go Backend API running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
});
