// Timetable Controller - handles timetable CRUD and availability queries
const Timetable = require('../models/Timetable');
const Faculty = require('../models/Faculty');
const Room = require('../models/Room');

exports.createTimetable = async (req, res) => {
  try {
    const { facultyId, roomId, day, startTime, endTime, subject, batch } = req.body;
    const timetable = new Timetable({
      facultyId,
      roomId,
      day,
      startTime,
      endTime,
      subject,
      batch
    });
    await timetable.save();
    res.status(201).json({ message: 'Timetable entry created', timetable });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate('facultyId')
      .populate('roomId');
    res.json(timetables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTimetableById = async (req, res) => {
  try {
    const timetable = await Timetable.findById(req.params.id)
      .populate('facultyId')
      .populate('roomId');
    if (!timetable) return res.status(404).json({ message: 'Timetable entry not found' });
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('facultyId')
      .populate('roomId');
    res.json({ message: 'Timetable updated', timetable });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: 'Timetable entry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteAllTimetables = async (req, res) => {
  try {
    await Timetable.deleteMany({});
    res.json({ message: 'All timetable entries deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAvailableFacultyNow = async (req, res) => {
  try {
    const now = new Date();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDay = dayNames[now.getDay()];
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    const busyFaculty = await Timetable.find({
      day: currentDay,
      startTime: { $lte: currentTime },
      endTime: { $gt: currentTime }
    }).distinct('facultyId');

    const availableFaculty = await Faculty.find({ _id: { $nin: busyFaculty } });
    res.json({
      currentTime,
      currentDay,
      totalFaculty: await Faculty.countDocuments(),
      availableCount: availableFaculty.length,
      availableFaculty
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFacultyAvailability = async (req, res) => {
  try {
    const { facultyId, day, time } = req.query;

    let query = {};
    if (facultyId) query.facultyId = facultyId;
    if (day) query.day = day;

    const schedules = await Timetable.find(query)
      .populate('facultyId')
      .populate('roomId');

    if (time) {
      const availableSchedules = schedules.filter(schedule => {
        return !(time >= schedule.startTime && time < schedule.endTime);
      });
      res.json({ isAvailable: availableSchedules.length === schedules.length, schedules: availableSchedules });
    } else {
      res.json({ schedules });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTimetableByDepartment = async (req, res) => {
  try {
    const department = req.params.department;
    const faculty = await Faculty.find({ department });
    const facultyIds = faculty.map(f => f._id);

    const timetables = await Timetable.find({ facultyId: { $in: facultyIds } })
      .populate('facultyId')
      .populate('roomId');

    res.json(timetables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.bulkImportTimetable = async (req, res) => {
  try {
    const timetableData = req.body;

    if (!Array.isArray(timetableData)) {
      return res.status(400).json({ message: 'Expected an array of timetable entries' });
    }

    const created = await Timetable.insertMany(timetableData);
    res.status(201).json({ message: 'Timetables imported', count: created.length, created });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
