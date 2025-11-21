# Faculty Availability Tracking System

A full-stack real-time faculty availability tracking system built with **React (Vite)**, **Node.js + Express**, **MongoDB**, and **Socket.IO**.

## 📋 Features

- ✅ **Real-time Faculty Availability** - View available faculty members at the current time with live updates (Socket.IO)
- ✅ **Faculty Management** - CRUD operations for faculty members with department filtering
- ✅ **Room/Block Management** - Manage classrooms, labs, and offices with building organization
- ✅ **Timetable Management** - Upload, view, and filter timetables by department, day, and time
- ✅ **Search & Filter** - Advanced search by faculty name, ID, email, department, and room
- ✅ **Admin Authentication** - JWT-based login for timetable uploads
- ✅ **Bulk Import** - Upload timetable data via JSON file
- ✅ **REST API** - Complete CRUD API endpoints with proper error handling

## 🛠 Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB with Mongoose ODM
- JWT Authentication (jsonwebtoken)
- Socket.IO for real-time updates
- CORS enabled

**Frontend:**
- React 18 with Vite
- React Router v6 for navigation
- Axios for API calls
- Socket.IO Client for real-time updates
- CSS3 with modern styling

## 📁 Project Structure

```
faculty-availability-system/
├── backend/
│   ├── models/              # MongoDB schemas
│   │   ├── Faculty.js
│   │   ├── Room.js
│   │   ├── Timetable.js
│   │   └── Admin.js
│   ├── routes/              # Express routes
│   │   ├── faculty.js
│   │   ├── rooms.js
│   │   ├── timetable.js
│   │   └── auth.js
│   ├── controllers/         # Business logic
│   │   ├── facultyController.js
│   │   ├── roomController.js
│   │   ├── timetableController.js
│   │   └── authController.js
│   ├── middleware/          # Custom middleware
│   │   └── auth.js          # JWT verification
│   ├── scripts/             # Utility scripts
│   │   ├── seedData.js      # Database seeding
│   │   └── sample_timetable.json
│   ├── server.js            # Express server entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   └── Navigation.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── FacultyList.jsx
│   │   │   ├── Rooms.jsx
│   │   │   ├── Timetable.jsx
│   │   │   ├── Upload.jsx
│   │   │   └── Login.jsx
│   │   ├── services/        # API & Socket services
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── styles/          # CSS styles
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file from example:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/faculty-availability
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   ADMIN_PASSWORD=admin123
   NODE_ENV=development
   ```

5. **Seed the database with sample data:**
   ```bash
   npm run seed
   ```

6. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📊 Database Schemas

### Faculty Schema
```javascript
{
  employeeId: String (unique),
  name: String,
  department: String (enum: ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical']),
  designation: String,
  email: String,
  phone: String,
  createdAt: Date
}
```

### Room Schema
```javascript
{
  roomNumber: String,
  buildingName: String,
  capacity: Number,
  type: String (enum: ['classroom', 'lab', 'office']),
  floor: Number,
  createdAt: Date
}
```

### Timetable Schema
```javascript
{
  facultyId: ObjectId (ref: Faculty),
  roomId: ObjectId (ref: Room),
  day: String (enum: ['Monday', 'Tuesday', ..., 'Sunday']),
  startTime: String (format: HH:MM),
  endTime: String (format: HH:MM),
  subject: String,
  batch: String,
  createdAt: Date
}
```

### Admin Schema
```javascript
{
  username: String (unique),
  password: String (hashed with bcrypt),
  createdAt: Date
}
```

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/login` | Admin login | No |
| POST | `/api/auth/init-admin` | Initialize admin user | No |

### Faculty
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/faculty` | Create faculty | Yes |
| GET | `/api/faculty` | Get all faculty | No |
| GET | `/api/faculty/:id` | Get faculty by ID | No |
| GET | `/api/faculty/department/:department` | Get faculty by department | No |
| PUT | `/api/faculty/:id` | Update faculty | Yes |
| DELETE | `/api/faculty/:id` | Delete faculty | Yes |

### Rooms
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/rooms` | Create room | Yes |
| GET | `/api/rooms` | Get all rooms | No |
| GET | `/api/rooms/:id` | Get room by ID | No |
| GET | `/api/rooms/building/:buildingName` | Get rooms by building | No |
| PUT | `/api/rooms/:id` | Update room | Yes |
| DELETE | `/api/rooms/:id` | Delete room | Yes |

### Timetable
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/timetable` | Create timetable entry | Yes |
| GET | `/api/timetable` | Get all timetables | No |
| GET | `/api/timetable/entry/:id` | Get timetable by ID | No |
| GET | `/api/timetable/availability/now` | Get available faculty NOW | No |
| GET | `/api/timetable/availability/query` | Query faculty availability | No |
| GET | `/api/timetable/department/:department` | Get timetable by department | No |
| POST | `/api/timetable/bulk/import` | Bulk import timetable | Yes |
| PUT | `/api/timetable/:id` | Update timetable | Yes |
| DELETE | `/api/timetable/:id` | Delete timetable entry | Yes |
| DELETE | `/api/timetable` | Delete all timetables | Yes |

## 📡 Sample API Requests

### 1. Initialize Admin (First Time Only)
```bash
curl -X POST http://localhost:5000/api/auth/init-admin
```

### 2. Login as Admin
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### 3. Get Available Faculty Now
```bash
curl http://localhost:5000/api/timetable/availability/now
```

### 4. Get All Faculty
```bash
curl http://localhost:5000/api/faculty
```

### 5. Get Faculty by Department
```bash
curl http://localhost:5000/api/faculty/department/Computer%20Science
```

### 6. Get All Rooms
```bash
curl http://localhost:5000/api/rooms
```

### 7. Get All Timetables
```bash
curl http://localhost:5000/api/timetable
```

### 8. Bulk Import Timetable (Requires Auth)
```bash
curl -X POST http://localhost:5000/api/timetable/bulk/import \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '[
    {
      "facultyId": "FACULTY_OBJECT_ID",
      "roomId": "ROOM_OBJECT_ID",
      "day": "Monday",
      "startTime": "09:00",
      "endTime": "10:30",
      "subject": "Data Structures",
      "batch": "CSE-B1"
    }
  ]'
```

### 9. Create New Faculty (Requires Auth)
```bash
curl -X POST http://localhost:5000/api/faculty \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "employeeId": "F009",
    "name": "Dr. New Faculty",
    "department": "Computer Science",
    "designation": "Assistant Professor",
    "email": "newfaculty@college.edu",
    "phone": "9876543218"
  }'
```

### 10. Query Faculty Availability
```bash
curl "http://localhost:5000/api/timetable/availability/query?facultyId=FACULTY_ID&day=Monday&time=10:00"
```

## 🔐 Authentication

The system uses **JWT (JSON Web Tokens)** for authentication.

1. **Login** to get a JWT token
2. **Include the token** in the `Authorization` header for protected endpoints:
   ```
   Authorization: Bearer YOUR_JWT_TOKEN
   ```

### Default Credentials (After Seeding)
- **Username:** admin
- **Password:** admin123 (or your custom `ADMIN_PASSWORD` in .env)

## 🔄 Real-Time Updates with Socket.IO

The frontend connects to Socket.IO to receive real-time faculty availability updates every 30 seconds.

**Socket Events:**
- `request-availability-update` - Client requests current availability
- `availability-update` - Server sends latest availability data
- `timetable-updated` - Notify all clients to refresh timetable

## 📤 Timetable Data Format (JSON)

**Sample timetable.json for bulk import:**

```json
[
  {
    "facultyId": "ObjectId_of_faculty",
    "roomId": "ObjectId_of_room",
    "day": "Monday",
    "startTime": "09:00",
    "endTime": "10:30",
    "subject": "Data Structures",
    "batch": "CSE-B1"
  },
  {
    "facultyId": "ObjectId_of_faculty",
    "roomId": "ObjectId_of_room",
    "day": "Tuesday",
    "startTime": "10:30",
    "endTime": "12:00",
    "subject": "DBMS",
    "batch": "CSE-B2"
  }
]
```

**Steps to upload:**
1. Login to the Upload page with admin credentials
2. Select or paste the JSON file
3. Click "Upload Timetable"
4. System will import all entries and notify real-time updates

## 🌐 Frontend Pages

### Home Page
- Displays available faculty at current time
- Real-time update every 30 seconds
- Shows statistics (total faculty, available count)
- Current day and time display

### Faculty List
- View all faculty members
- Search by name, employee ID, or email
- Filter by department
- Displays designation and contact info

### Rooms
- View all rooms/blocks
- Filter by building name
- Filter by room type (classroom, lab, office)
- Shows capacity and floor information

### Timetable
- View all timetable entries
- Filter by department
- Filter by day of week
- Shows faculty, subject, batch, time slot

### Upload Timetable
- Admin login interface
- JSON file upload
- JSON data preview
- Bulk import functionality

## 📝 Environment Variables

**Backend (.env):**
```env
MONGODB_URI=mongodb://localhost:27017/faculty-availability
PORT=5000
JWT_SECRET=your_secret_key_here
ADMIN_PASSWORD=admin123
NODE_ENV=development
```

**Frontend (vite.config.js):**
- Proxy configured to `http://localhost:5000/api`

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
- Start MongoDB: `mongod` (Windows) or check MongoDB service status
- Verify `MONGODB_URI` in `.env`

### Port Already in Use
- Backend (5000): `lsof -i :5000` and kill the process
- Frontend (5173): Vite will automatically use next available port

### Socket.IO Connection Failed
- Ensure backend is running on port 5000
- Check CORS configuration in `server.js`
- Frontend URL must match CORS origin

### JWT Token Invalid
- Token may have expired (24-hour expiration)
- Login again to get a new token
- Clear localStorage if needed: `localStorage.removeItem('token')`

## 📚 Sample Seed Data

The `seedData.js` script automatically creates:
- **8 Faculty Members** across 5 departments
- **10 Rooms** across 3 buildings
- **10 Timetable Entries** with realistic schedules
- **Admin User** with default credentials

Run after installation:
```bash
npm run seed
```

## 🚢 Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables on hosting platform
2. Connect MongoDB Atlas (cloud)
3. Deploy Node.js application

### Frontend Deployment (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy the `dist` folder
3. Update API base URL for production

## 📄 License

MIT License - Feel free to use this project for educational purposes.

## 🤝 Contributing

Feel free to fork, create issues, and submit pull requests!

---

**Created:** November 2025  
**Status:** Production Ready ✅
