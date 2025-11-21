// Room Controller - handles room CRUD operations
const Room = require('../models/Room');

exports.createRoom = async (req, res) => {
  try {
    const { roomNumber, buildingName, capacity, type, floor } = req.body;
    const room = new Room({
      roomNumber,
      buildingName,
      capacity,
      type,
      floor
    });
    await room.save();
    res.status(201).json({ message: 'Room created', room });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Room updated', room });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    await Room.findByIdAndDelete(req.params.id);
    res.json({ message: 'Room deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRoomsByBuilding = async (req, res) => {
  try {
    const rooms = await Room.find({ buildingName: req.params.buildingName });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
