// Seed Script - Populates database with initial faculty, rooms, and timetable data
require('dotenv').config();
const mongoose = require('mongoose');
const Faculty = require('../models/Faculty');
const Room = require('../models/Room');
const Timetable = require('../models/Timetable');
const Admin = require('../models/Admin');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Faculty.deleteMany({});
    await Room.deleteMany({});
    await Timetable.deleteMany({});
    console.log('Cleared existing data');

    // Create Faculty
    const facultyData = [
      { employeeId: 'F001', name: 'Dr. Rajesh Kumar', department: 'Computer Science', designation: 'Professor', email: 'rajesh.kumar@college.edu', phone: '9876543210' },
      { employeeId: 'F002', name: 'Ms. Priya Sharma', department: 'Computer Science', designation: 'Associate Professor', email: 'priya.sharma@college.edu', phone: '9876543211' },
      { employeeId: 'F003', name: 'Dr. Amit Patel', department: 'Electronics', designation: 'Professor', email: 'amit.patel@college.edu', phone: '9876543212' },
      { employeeId: 'F004', name: 'Ms. Neha Verma', department: 'Electronics', designation: 'Assistant Professor', email: 'neha.verma@college.edu', phone: '9876543213' },
      { employeeId: 'F005', name: 'Dr. Vikram Singh', department: 'Mechanical', designation: 'Professor', email: 'vikram.singh@college.edu', phone: '9876543214' },
      { employeeId: 'F006', name: 'Mr. Suresh Reddy', department: 'Mechanical', designation: 'Assistant Professor', email: 'suresh.reddy@college.edu', phone: '9876543215' },
      { employeeId: 'F007', name: 'Dr. Anjali Gupta', department: 'Civil', designation: 'Associate Professor', email: 'anjali.gupta@college.edu', phone: '9876543216' },
      { employeeId: 'F008', name: 'Mr. Rohit Mahajan', department: 'Electrical', designation: 'Assistant Professor', email: 'rohit.mahajan@college.edu', phone: '9876543217' }
    ];

    const createdFaculty = await Faculty.insertMany(facultyData);
    console.log(`Created ${createdFaculty.length} faculty members`);

    // Create Rooms
    const roomData = [
      { roomNumber: '101', buildingName: 'Main Block', capacity: 60, type: 'classroom', floor: 1 },
      { roomNumber: '102', buildingName: 'Main Block', capacity: 50, type: 'classroom', floor: 1 },
      { roomNumber: '103', buildingName: 'Main Block', capacity: 45, type: 'lab', floor: 1 },
      { roomNumber: '201', buildingName: 'Main Block', capacity: 55, type: 'classroom', floor: 2 },
      { roomNumber: '202', buildingName: 'Main Block', capacity: 40, type: 'lab', floor: 2 },
      { roomNumber: '301', buildingName: 'Block B', capacity: 30, type: 'classroom', floor: 3 },
      { roomNumber: '302', buildingName: 'Block B', capacity: 25, type: 'lab', floor: 3 },
      { roomNumber: '101', buildingName: 'Block C', capacity: 35, type: 'office', floor: 1 },
      { roomNumber: '102', buildingName: 'Block C', capacity: 20, type: 'office', floor: 1 },
      { roomNumber: '103', buildingName: 'Block C', capacity: 60, type: 'classroom', floor: 1 }
    ];

    const createdRooms = await Room.insertMany(roomData);
    console.log(`Created ${createdRooms.length} rooms`);

    // Create Timetable
    const timetableData = [
      // Monday - Computer Science
      { facultyId: createdFaculty[0]._id, roomId: createdRooms[0]._id, day: 'Monday', startTime: '09:00', endTime: '10:30', subject: 'Data Structures', batch: 'CSE-B1' },
      { facultyId: createdFaculty[1]._id, roomId: createdRooms[1]._id, day: 'Monday', startTime: '10:30', endTime: '12:00', subject: 'DBMS', batch: 'CSE-B2' },
      { facultyId: createdFaculty[0]._id, roomId: createdRooms[2]._id, day: 'Monday', startTime: '14:00', endTime: '15:30', subject: 'Data Structures Lab', batch: 'CSE-B1' },

      // Tuesday - Electronics
      { facultyId: createdFaculty[2]._id, roomId: createdRooms[3]._id, day: 'Tuesday', startTime: '09:00', endTime: '10:30', subject: 'Digital Design', batch: 'ECE-B1' },
      { facultyId: createdFaculty[3]._id, roomId: createdRooms[4]._id, day: 'Tuesday', startTime: '10:30', endTime: '12:00', subject: 'Microprocessors Lab', batch: 'ECE-B2' },

      // Wednesday - Mechanical
      { facultyId: createdFaculty[4]._id, roomId: createdRooms[5]._id, day: 'Wednesday', startTime: '09:00', endTime: '10:30', subject: 'Thermodynamics', batch: 'ME-B1' },
      { facultyId: createdFaculty[5]._id, roomId: createdRooms[6]._id, day: 'Wednesday', startTime: '11:00', endTime: '12:30', subject: 'CAD Lab', batch: 'ME-B2' },

      // Thursday - Civil
      { facultyId: createdFaculty[6]._id, roomId: createdRooms[7]._id, day: 'Thursday', startTime: '09:00', endTime: '10:30', subject: 'Structural Analysis', batch: 'CE-B1' },

      // Friday - Electrical
      { facultyId: createdFaculty[7]._id, roomId: createdRooms[8]._id, day: 'Friday', startTime: '09:00', endTime: '10:30', subject: 'Power Systems', batch: 'EE-B1' },
      { facultyId: createdFaculty[0]._id, roomId: createdRooms[9]._id, day: 'Friday', startTime: '10:30', endTime: '12:00', subject: 'Web Development', batch: 'CSE-B3' }
    ];

    const createdTimetables = await Timetable.insertMany(timetableData);
    console.log(`Created ${createdTimetables.length} timetable entries`);

    // Create Admin User
    await Admin.deleteMany({});
    const admin = new Admin({
      username: 'admin',
      password: process.env.ADMIN_PASSWORD || 'admin123'
    });
    await admin.save();
    console.log(`Admin user created (username: admin, password: ${process.env.ADMIN_PASSWORD || 'admin123'})`);

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
