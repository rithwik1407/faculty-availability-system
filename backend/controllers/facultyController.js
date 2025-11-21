// Faculty Controller - handles faculty CRUD operations
const Faculty = require('../models/Faculty');

exports.createFaculty = async (req, res) => {
  try {
    const { employeeId, name, department, designation, email, phone } = req.body;
    const faculty = new Faculty({
      employeeId,
      name,
      department,
      designation,
      email,
      phone
    });
    await faculty.save();
    res.status(201).json({ message: 'Faculty created', faculty });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find();
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) return res.status(404).json({ message: 'Faculty not found' });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Faculty updated', faculty });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteFaculty = async (req, res) => {
  try {
    await Faculty.findByIdAndDelete(req.params.id);
    res.json({ message: 'Faculty deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFacultyByDepartment = async (req, res) => {
  try {
    const faculty = await Faculty.find({ department: req.params.department });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
