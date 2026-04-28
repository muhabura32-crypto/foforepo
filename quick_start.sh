#!/bin/bash

echo "========================================"
echo "Stock Inventory Management System"
echo "Quick Start Script"
echo "========================================"
echo ""

# Check if running in WSL or Windows
if command -v cmd.exe &> /dev/null; then
    echo "Windows environment detected"
    IS_WINDOWS=true
else
    echo "Linux/Unix environment detected"
    IS_WINDOWS=false
fi

echo ""
echo "Step 1: Checking Node.js installation..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✓ Node.js is installed ($NODE_VERSION)"
else
    echo "✗ Node.js is not installed"
    echo "  Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

echo ""
echo "Step 2: Checking MySQL installation..."
if command -v mysql &> /dev/null; then
    echo "✓ MySQL client is installed"
else
    echo "⚠ MySQL client not found"
    echo "  Please install MySQL Server 8.0+"
    echo "  Download: https://dev.mysql.com/downloads/mysql/"
fi

echo ""
echo "Step 3: Installing backend dependencies..."
cd /Fofo/backend
npm install --silent
echo "✓ Backend dependencies installed"

echo ""
echo "Step 4: Installing frontend dependencies..."
cd /Fofo/frontend
npm install --silent
echo "✓ Frontend dependencies installed"

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo ""
echo "1. Start MySQL server"
echo "2. Import database schema:"
echo "   mysql -u root -p sims_db < /Fofo/database.sql"
echo ""
echo "3. Start the backend server:"
echo "   cd /Fofo/backend && npm run dev"
echo ""
echo "4. In a new terminal, start the frontend:"
echo "   cd /Fofo/frontend && npm run dev"
echo ""
echo "5. Open browser to: http://localhost:173"
echo ""
echo "6. Create admin user (via SQL or register page)"
echo ""
echo "========================================"
echo "For detailed instructions, see INSTALL.md"
echo "========================================"
