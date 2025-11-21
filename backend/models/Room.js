// Room/Block Schema - stores room and building information
const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true
  },
  buildingName: {
    type: String,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['classroom', 'lab', 'office'],
    required: true
  },
  floor: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

roomSchema.index({ buildingName: 1, roomNumber: 1 }, { unique: true });

module.exports = mongoose.model('Room', roomSchema);
