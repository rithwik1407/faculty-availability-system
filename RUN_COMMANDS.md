# 🚀 EXACT COMMANDS TO RUN

Copy and paste these exact commands to get your application running.

---

## Step 1: Start MongoDB (PowerShell)

```powershell
mongod
```

**Keep this terminal open!**
You should see: `MongoDB starting with PID XXX`

---

## Step 2: Backend Setup (New PowerShell Terminal)

```powershell
cd s:\BLOG-APP\faculty-availability-system\backend
npm install
npm run seed
npm run dev
```

**Expected output:**
```
MongoDB connected
Server running on http://localhost:5000
Admin user created successfully (username: admin, password: admin123)
```

**Keep this terminal open!**

---

## Step 3: Frontend Setup (New PowerShell Terminal)

```powershell
cd s:\BLOG-APP\faculty-availability-system\frontend
npm install
npm run dev
```

**Expected output:**
```
  VITE v4.4.9  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

**Keep this terminal open!**

---

## Step 4: Open Your Browser

Navigate to:
```
http://localhost:5173
```

---

## 🎯 Test the Application

### ✅ Homepage
- You should see "Available Faculty Members" list
- Real-time updates every 30 seconds
- Shows current day, time, and statistics

### ✅ Faculty List
- Click "Faculty List" in navigation
- Try searching for a faculty name
- Try filtering by department

### ✅ Rooms
- Click "Rooms" in navigation
- Try filtering by building
- Try filtering by room type

### ✅ Timetable
- Click "Timetable" in navigation
- Try filtering by day
- Try filtering by department

### ✅ Upload Timetable (Admin)
- Click "Upload" in navigation
- Login with:
  - Username: `admin`
  - Password: `admin123`
- Paste or upload JSON data
- Click "Upload Timetable"

---

## 🧪 Quick API Tests (PowerShell)

### Test 1: Get Available Faculty Now
```powershell
Invoke-WebRequest http://localhost:5000/api/timetable/availability/now | Select-Object -ExpandProperty Content
```

### Test 2: Get All Faculty
```powershell
Invoke-WebRequest http://localhost:5000/api/faculty | Select-Object -ExpandProperty Content
```

### Test 3: Get All Rooms
```powershell
Invoke-WebRequest http://localhost:5000/api/rooms | Select-Object -ExpandProperty Content
```

### Test 4: Get All Timetables
```powershell
Invoke-WebRequest http://localhost:5000/api/timetable | Select-Object -ExpandProperty Content
```

### Test 5: Admin Login
```powershell
$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body | Select-Object -ExpandProperty Content
```

---

## 🛑 Stopping Services

### Stop Frontend
- Press `Ctrl + C` in frontend terminal
- Terminal will close

### Stop Backend
- Press `Ctrl + C` in backend terminal
- Terminal will close

### Stop MongoDB
- Press `Ctrl + C` in MongoDB terminal
- Or close the terminal window

---

## 🔧 Troubleshooting Commands

### If Port 5000 is Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace XXXX with PID)
taskkill /PID XXXX /F
```

### If Port 5173 is Already in Use
Vite automatically uses next available port (5174, 5175, etc.)

### If MongoDB Won't Start
```powershell
# Check if MongoDB is installed
mongod --version

# If not installed, download from:
# https://www.mongodb.com/try/download/community
```

### Reset Database (Delete All Data)
```powershell
cd s:\BLOG-APP\faculty-availability-system\backend
npm run seed
```

### Check Backend Logs
- Look at terminal where `npm run dev` is running
- All API calls will show in console

### Check Frontend Errors
- Open browser DevTools: `F12` or `Right-click > Inspect`
- Check Console tab for JavaScript errors
- Check Network tab for API failures

---

## 📝 Environment Setup (One-Time)

### Backend .env File
If not already created, create `s:\BLOG-APP\faculty-availability-system\backend\.env`:

```env
MONGODB_URI=mongodb://localhost:27017/faculty-availability
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_in_production
ADMIN_PASSWORD=admin123
NODE_ENV=development
```

---

## 📚 File Locations Quick Reference

| What | Location |
|------|----------|
| Backend | `s:\BLOG-APP\faculty-availability-system\backend\` |
| Frontend | `s:\BLOG-APP\faculty-availability-system\frontend\` |
| API Docs | `s:\BLOG-APP\faculty-availability-system\README.md` |
| Quick Start | `s:\BLOG-APP\faculty-availability-system\QUICKSTART.md` |
| Setup Guide | `s:\BLOG-APP\faculty-availability-system\INSTALLATION.md` |
| Architecture | `s:\BLOG-APP\faculty-availability-system\PROJECT_OVERVIEW.md` |
| Features | `s:\BLOG-APP\faculty-availability-system\CHECKLIST.md` |

---

## 💾 Sample Data Access

After seeding, you can query the database:

### Faculty
- 8 faculty members across 5 departments
- Accessible at: GET `/api/faculty`

### Rooms
- 10 rooms across 3 buildings
- Accessible at: GET `/api/rooms`

### Timetables
- 10 entries for Monday-Friday
- Accessible at: GET `/api/timetable`

### Admin
- Username: `admin`
- Password: `admin123`
- Login at: POST `/api/auth/login`

---

## 🎓 Default Admin Credentials

**For uploading timetables:**
- Username: `admin`
- Password: `admin123`

**Change password:**
1. Edit `.env` file
2. Change `ADMIN_PASSWORD=newpassword`
3. Run `npm run seed` again
4. Use new password

---

## ✅ Verification Checklist

After running all commands, verify:

- [ ] MongoDB terminal shows "waiting for connections"
- [ ] Backend terminal shows "Server running on http://localhost:5000"
- [ ] Frontend terminal shows "Local: http://localhost:5173/"
- [ ] Browser loads http://localhost:5173 without errors
- [ ] Homepage shows faculty list
- [ ] Can navigate to other pages
- [ ] Logout and Login work on Upload page
- [ ] Real-time updates visible on homepage
- [ ] API calls work (test endpoints)

---

## 📞 Quick Help

### If something doesn't work:
1. Check all 3 terminals are running
2. Check browser console (F12) for errors
3. Check backend terminal for API errors
4. Try refreshing browser (Ctrl + F5)
5. Stop all services and restart
6. Read QUICKSTART.md for detailed guide

### Common Issues:
- **Port already in use:** Kill process or wait, try different port
- **MongoDB not found:** Install MongoDB from official website
- **npm install fails:** Delete node_modules, npm cache clean --force, try again
- **API not responding:** Check backend is running, check URL is correct
- **Login fails:** Ensure admin was created (npm run seed)

---

## 🎯 Next Steps

1. ✅ Run all commands above
2. ✅ Test the application
3. ✅ Explore all pages
4. ✅ Try admin upload
5. ✅ Read documentation
6. ✅ Customize as needed
7. ✅ Deploy when ready

---

## 📖 Documentation Order

Read in this order:
1. **START_HERE.md** (this folder) - Overview
2. **QUICKSTART.md** (this folder) - Quick 5-min setup
3. **README.md** (this folder) - Full documentation
4. **PROJECT_OVERVIEW.md** (this folder) - Architecture
5. **CHECKLIST.md** (this folder) - Features

---

**Happy coding! 🚀**

All commands are ready to copy and paste.
Everything should work exactly as shown.
