# Stock Inventory Management System - Installation Guide

## Prerequisites
- Windows 10/11 (64-bit)
- Node.js 18+ installed
- MySQL 8.0+ (or MariaDB)

## Quick Start

### 1. Install MySQL

#### Option A: Manual MySQL Installation
1. Download MySQL Installer from: https://dev.mysql.com/downloads/installer/
2. Run the installer and choose "Developer Default" setup
3. Set root password (remember it for .env configuration)
4. Complete installation

#### Option B: Using Chocolatey (Windows Package Manager)
```powershell
# Install Chocolatey if not installed
Set-ExecutionPolicy Bypass -Scope Process -Force
[System.Net.ServiceBaseManagement.ServicePointManager]::SecurityProtocol = [System.Net.ServiceBaseManagement.ServicePointManager]::SecurityProtocol -bor 3072
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install MySQL
choco install mysql -y
```

#### Option C: Using WSL2 (Recommended for Windows)
```powershell
# Enable WSL
wsl --install

# Install Ubuntu from Microsoft Store
# Then inside Ubuntu:
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

### 2. Configure Database Connection

Edit `/Fofo/backend/.env` file:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=sims_db
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_12345
NODE_ENV=development
```

### 3. Initialize Database

Connect to MySQL and run:
```sql
CREATE DATABASE IF NOT EXISTS sims_db;
USE sims_db;

-- Run the SQL from database.sql
SOURCE C:/Fofo/database.sql;
```

Or use mysql command:
```bash
mysql -u root -p sims_db < C:\Fofo\database.sql
```

### 4. Start Backend Server

```bash
cd /Fofo/backend
npm install
npm run dev
```

Backend will run on http://localhost:5000

### 5. Start Frontend Application

Open new terminal:
```bash
cd /Fofo/frontend
npm install
npm run dev
```

Frontend will run on http://localhost:5173

### 6. Create Admin User

1. Access http://localhost:173 in browser
2. Register new admin user (or use SQL directly):

```javascript
// Generate password hash
const bcrypt = require('bcrypt');
bcrypt.hash('admin123', 10).then(console.log);
```

Then insert into database:
```sql
INSERT INTO users (full_name, email, password, role) 
VALUES ('Admin User', 'admin@sims.com', '$2b$10$YOUR_HASH_HERE', 'admin');
```

## Windows Setup Without MySQL Installation

For testing purposes, you can use a mock database by modifying the backend to use an in-memory data store. However, for production use, MySQL is required.

## Verification

### Check Backend
```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

### Check Frontend
Open browser to http://localhost:5173
Should see login page

### Database Connection Test
```bash
mysql -u root -p -e "USE sims_db; SHOW TABLES;"
```

Should show 4 tables: users, spare_parts, stock_in, stock_out

## Troubleshooting

### MySQL Connection Refused
- Ensure MySQL service is running: `net start MySQL80`
- Check port 3306 is not blocked: `netstat -ano | findstr :3306`
- Verify credentials in .env file

### Port 5000 Already in Use
- Stop other services using port 5000
- Or change PORT in .env to another value (e.g., 5001)

### Port 5173 Already in Use
- Change server port in vite.config.js

### npm Install Fails
- Clear npm cache: `npm cache clean --force`
- Try using yarn instead of npm

### bcrypt Build Fails on Windows
- Install Python 3 and Visual Studio Build Tools
- Or use `npm install --global --production windows-build-tools`

## Production Deployment

### Backend
```bash
cd /Fofo/backend
npm run build  # If applicable
npm start      # Production mode
```

### Frontend
```bash
cd /Fofo/frontend
npm run build
# Deploy dist/ folder to web server
```

## Security Checklist
- [ ] Change default JWT secret
- [ ] Use strong database password
- [ ] Enable MySQL remote access restrictions
- [ ] Use HTTPS in production
- [ ] Implement rate limiting
- [ ] Add input sanitization
- [ ] Regular database backups
- [ ] Update dependencies regularly

## Default Credentials
After setup, create admin user:
- Email: admin@sims.com
- Password: admin123 (change immediately)
- Role: admin