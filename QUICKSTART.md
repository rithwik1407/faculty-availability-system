# Faculty Availability Tracking System - Quick Start Guide

## ⚡ Quick Start (5 Minutes)

### Step 1: Install MongoDB
If you don't have MongoDB installed:
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **macOS**: `brew install mongodb-community`
- **Linux**: Follow official MongoDB installation guide

Start MongoDB:
```powershell
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

### Step 2: Backend Setup
```powershell
cd backend
npm install
npm run seed
npm run dev
```
✅ Backend running on http://localhost:5000

### Step 3: Frontend Setup (New Terminal)
```powershell
cd frontend
npm install
npm run dev
```
✅ Frontend running on http://localhost:5173

### Step 4: Access the Application
Open browser: **http://localhost:5173**

### Step 5: Login (Optional - for uploads)
- Go to **Upload Timetable** page
- Username: `admin`
- Password: `admin123`

---

## 📋 What's Included in Seed Data

After running `npm run seed`, the database has:
- ✅ 8 Faculty Members (Computer Science, Electronics, Mechanical, Civil, Electrical)
- ✅ 10 Rooms (Main Block, Block B, Block C with different room types)
- ✅ 10 Sample Timetable Entries (realistic schedules)
- ✅ Admin User (username: admin, password: admin123)

---

## 🧪 Quick Test

### 1. Check Available Faculty (Home Page)
Visit: http://localhost:5173/
Should show available faculty for current time

### 2. View Faculty List
Visit: http://localhost:5173/faculty
Try filtering by department

### 3. View Timetable
Visit: http://localhost:5173/timetable
Try filtering by day

### 4. Upload Custom Timetable
Visit: http://localhost:5173/upload
- Login with admin credentials
- Paste JSON sample data or upload file
- Check timetable page for updates

---

## 🔗 Useful Endpoints to Test

### Get Available Faculty Now
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/timetable/availability/now"
```

### Get All Faculty
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/faculty"
```

### Get Faculty by Department
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/faculty/department/Computer%20Science"
```

### Login as Admin
```powershell
$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

---

## 📁 Project Folders

```
faculty-availability-system/
├── backend/          → Node.js + Express API
├── frontend/         → React Vite app
└── README.md         → Full documentation
```

---

## ⚙️ Environment Files

### Backend (.env)
Located at: `backend/.env`
```env
MONGODB_URI=mongodb://localhost:27017/faculty-availability
PORT=5000
JWT_SECRET=your_secret_key
ADMIN_PASSWORD=admin123
```

### Frontend (vite.config.js)
Already configured with API proxy to backend

---

## 🔄 Real-Time Updates

- Homepage automatically refreshes availability every 30 seconds
- Uses Socket.IO for live updates
- No manual refresh needed

---

## 📞 Default Credentials

**Admin User (for uploads):**
- Username: `admin`
- Password: `admin123`

**Change password:** Update `ADMIN_PASSWORD` in `.env` and reseed

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` in backend/frontend |
| Port 5000 already in use | Change PORT in .env or kill existing process |
| MongoDB connection failed | Start MongoDB service |
| Frontend API calls failing | Ensure backend is running on 5000 |
| Socket.IO not connecting | Check CORS in server.js matches frontend URL |

---

## 📚 Next Steps

1. **Customize Data:**
   - Edit `backend/scripts/seedData.js` for different sample data
   - Run `npm run seed` again

2. **Add More Faculty:**
   - Use Upload page with JSON
   - Or POST to `/api/faculty` endpoint

3. **Customize Styling:**
   - Edit `frontend/src/styles/global.css`
   - Modify color variables in `:root`

4. **Deploy:**
   - Backend: Use Heroku, Railway, or Render
   - Frontend: Use Vercel or Netlify
   - Database: Use MongoDB Atlas (cloud)

---

## 📖 Full Documentation

See `README.md` for:
- Complete API endpoints
- Database schemas
- All environment variables
- Deployment instructions
- Full feature list

---

**Happy coding! 🚀**
