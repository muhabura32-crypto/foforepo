# Stock Inventory Management System (SIMS)

## Overview
A complete web-based Stock Inventory Management System for managing spare parts inventory with full CRUD operations, stock tracking, and reporting features.

## Tech Stack
- **Backend**: Node.js + Express
- **Frontend**: React.js + Tailwind CSS
- **Database**: MySQL
- **Authentication**: JWT-based

## Database Setup

### 1. Create Database
```sql
source database.sql;
```

### 2. Database Configuration
Update the `.env` file in the backend folder with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sims_db
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_12345
NODE_ENV=development
```

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Frontend Development Server
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Project Structure

```
Fofo/
├── backend/
│   ├── server.js            # Main server file
│   ├── package.json         # Backend dependencies
│   ├── .env                 # Environment variables
│   ├── database.sql         # Database schema
│   ├── middleware/
│   │   └── auth.js          # Authentication middleware
│   └── routes/
│       ├── auth.js          # Authentication routes
│       ├── parts.js         # Spare parts management routes
│       ├── stockIn.js       # Stock in routes
│       └── stockOut.js      # Stock out routes
├── frontend/
│   ├── package.json         # Frontend dependencies
│   ├── vite.config.js       # Vite configuration
│   ├── postcss.config.js    # PostCSS configuration
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   ├── index.html           # HTML entry point
│   └── src/
│       ├── main.jsx         # React entry point
│       ├── App.jsx          # Main App component
│       ├── index.css        # Global styles
│       ├── context/
│       │   └── AuthContext.jsx  # Authentication context
│       ├── components/
│       │   ├── Navbar.jsx       # Navigation bar
│       │   └── StatsCard.jsx    # Stats display card
│       ├── pages/
│       │   ├── Login.jsx        # Login page
│       │   ├── Dashboard.jsx    # Dashboard page
│       │   ├── Parts.jsx        # Parts management page
│       │   ├── StockIn.jsx      # Stock in page
│       │   └── StockOut.jsx     # Stock out page
│       └── services/
│           └── api.js           # API service
└── database.sql                  # Database schema file
```

## Features

### Authentication
- User login/logout
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access (admin/manager)

### Spare Parts Management
- Create, Read, Update, Delete parts
- Search functionality
- Real-time quantity tracking

### Stock In Management
- Record incoming stock
- Automatic quantity updates
- Price tracking
- Entry history

### Stock Out Management
- Record outgoing stock
- Quantity validation (prevent negative stock)
- Price tracking
- Issue history

### Dashboard
- Summary statistics
- Recent stock in/out records
- Quick overview

## Default User
You can create an admin user by registering through the system or by running:

```sql
INSERT INTO users (full_name, email, password, role) 
VALUES ('Admin User', 'admin@sims.com', '$2b$10$YourHashedPasswordHere', 'admin');
```

Note: You'll need to generate a bcrypt hash for the password using Node.js:

```javascript
const bcrypt = require('bcrypt');
const saltRounds = 10;
const plainPassword = 'admin123';
bcrypt.hash(plainPassword, saltRounds).then(hash => console.log(hash));
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register new user
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Spare Parts
- `GET /api/parts` - Get all parts
- `GET /api/parts/:id` - Get single part
- `POST /api/parts` - Create part
- `PUT /api/parts/:id` - Update part
- `DELETE /api/parts/:id` - Delete part
- `GET /api/parts/stats` - Get statistics

### Stock In
- `GET /api/stock-in` - Get all stock in records
- `POST /api/stock-in` - Create stock in record
- `DELETE /api/stock-in/:id` - Delete record

### Stock Out
- `GET /api/stock-out` - Get all stock out records
- `POST /api/stock-out` - Create stock out record
- `DELETE /api/stock-out/:id` - Delete record

## Security Features
- Password hashing with bcrypt
- JWT authentication
- Input validation
- SQL injection prevention (prepared statements)
- CORS protection
- Environment variable configuration

## Database Triggers
The system uses MySQL triggers to automatically update the spare parts quantity:
- `after_stock_in_insert` - Increases quantity after stock in
- `after_stock_out_insert` - Decreases quantity after stock out

## Running the System

1. Start MySQL server
2. Import database schema: `mysql -u root -p sims_db < database.sql`
3. Start backend: `cd backend && npm run dev`
4. Start frontend: `cd frontend && npm run dev`
5. Open browser: `http://localhost:5173`

## Testing
- Login with admin credentials
- Add spare parts
- Record stock in transactions
- Record stock out transactions
- Verify quantity updates automatically
- Check dashboard statistics
- Test search and filter functions