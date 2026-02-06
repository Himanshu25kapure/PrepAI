# PrepAI - Smart Interview Preparation & Tracking Platform

A production-ready MERN stack SaaS application for structured interview preparation with tracking, analytics, and the unique **Interview Readiness Score (IRS)** feature.

## 🚀 Features

### User Features
- **Interview Readiness Score (IRS)** - Unique feature calculating your interview readiness (0-100)
- **DSA Topic Tracker** - Track progress across Arrays, Strings, Trees, Graphs, DP, etc.
- **Company-wise Roadmaps** - Preparation guides for TCS, Infosys, Amazon, etc.
- **Daily Streak System** - Track consistency with calendar view
- **Mock Interview Scheduler** - Schedule and track practice interviews
- **Weak Area Analysis** - Automatic detection of topics needing improvement
- **Visual Analytics** - Charts and progress visualization

### Admin Features
- Manage companies and interview patterns
- Add/edit DSA topics
- View platform usage statistics

## 🛠 Tech Stack

- **Frontend:** React 18, React Router, Context API, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Auth:** JWT (Access + Refresh tokens), bcryptjs
- **UI:** Custom CSS with CSS variables, modern dark theme

## 📁 Project Structure

```
PrepAI/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # React Context providers
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   └── styles/        # CSS files
│   └── package.json
│
├── server/                 # Express Backend
│   ├── config/            # Database configuration
│   ├── controllers/       # Route handlers
│   ├── middleware/        # Auth middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── utils/             # Helper utilities
│   ├── scripts/           # Seed data scripts
│   └── package.json
│
└── README.md
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Seed the database with sample data
npm run seed

# Start the server
npm run dev
```

### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/prepai
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_EXPIRE=1h
```

## 🔐 Demo Credentials

| Role    | Email              | Password   |
|---------|-------------------|------------|
| Student | student@prepai.com | student123 |
| Admin   | admin@prepai.com   | admin123   |

## 📊 Interview Readiness Score (IRS) Algorithm

The IRS is calculated using a weighted formula:

```
IRS = (DSA × 0.4) + (Mock × 0.25) + (Streak × 0.15) + (Behavioral × 0.2)
```

Where:
- **DSA Score (40%)** - Based on topic completion percentage
- **Mock Score (25%)** - Based on mock interview ratings (avg × 20)
- **Streak Score (15%)** - Based on current streak (capped at 30 days)
- **Behavioral Score (20%)** - Based on behavioral topic completion

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Topics
- `GET /api/topics` - Get all topics
- `GET /api/topics/progress` - Get user's topic progress
- `PUT /api/topics/:id/progress` - Update topic progress

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get company details

### Streaks
- `GET /api/streaks` - Get streak data
- `POST /api/streaks/mark` - Mark today's preparation

### Mock Interviews
- `GET /api/mocks` - Get all mock interviews
- `POST /api/mocks` - Create mock interview
- `PUT /api/mocks/:id` - Update mock interview

### IRS
- `GET /api/irs` - Get Interview Readiness Score
- `GET /api/irs/weak-areas` - Get weak areas analysis

## 🎨 Design Decisions

1. **Dark Theme** - Modern, easy on the eyes, professional look
2. **Glassmorphism** - Subtle glass effects for depth
3. **CSS Variables** - Consistent theming and easy customization
4. **Mobile-First** - Responsive design for all devices
5. **Modular Components** - Reusable, maintainable code structure

## 🧪 Testing

```bash
# Run backend tests (when implemented)
cd server && npm test

# Run frontend tests (when implemented)
cd client && npm test
```

## 📝 License

MIT License - feel free to use this project for learning or production.

## 👨‍💻 Author

Built as a portfolio project demonstrating full-stack development skills.