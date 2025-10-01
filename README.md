# 🍕 Slice & Go - Full Stack Pizza Ordering App

A modern, responsive pizza ordering application built with React, TypeScript, and Express.js.

## ✨ Features

- **🍕 Browse Menu**: View delicious pizzas with images and descriptions
- **🛒 Shopping Cart**: Add items, adjust quantities, and manage your order
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Real-time Orders**: Place orders that get saved to the backend
- **🎨 Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **🔧 Full Stack**: Complete frontend-backend architecture

## 🚀 Live Demo

**Frontend**: [Your Vercel URL here]  
**Backend API**: [Your Railway URL here]

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **shadcn/ui** for components
- **React Router** for navigation
- **React Query** for data fetching

### Backend
- **Node.js** with Express
- **CORS** enabled for cross-origin requests
- **In-memory storage** (easily replaceable with database)
- **RESTful API** design

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/slice-and-go-app.git
   cd slice-and-go-app
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   cd ..
   ```

3. **Start the development servers**
   ```bash
   # Terminal 1 - Start backend (port 3001)
   cd backend
   npm start
   
   # Terminal 2 - Start frontend (port 8080)
   npm run dev
   ```

4. **Open your browser**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:3001/api

## 🎯 Usage

1. **Browse the menu** - See available pizzas with prices
2. **Add to cart** - Click "Add to Cart" on any pizza
3. **Manage cart** - Adjust quantities or remove items
4. **Checkout** - Fill out delivery information
5. **Place order** - Get order confirmation with estimated delivery time

## 🔌 API Endpoints

### Pizzas
- `GET /api/pizzas` - Get all pizzas
- `GET /api/pizzas/:id` - Get pizza by ID
- `POST /api/pizzas` - Create new pizza (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

### Health
- `GET /api/health` - Health check endpoint

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Backend (Railway)
1. Connect GitHub repository
2. Select backend folder
3. Deploy with automatic scaling

### Environment Variables
Update `src/lib/api.ts` with your deployed backend URL:
```typescript
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-url.railway.app/api'
  : 'http://localhost:3001/api';
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Pizza images from Unsplash
- Icons from Lucide React
- UI components from shadcn/ui
- Built with ❤️ for pizza lovers everywhere

---

**Made with 🍕 and 💻**