// Socket.IO Service - real-time updates
import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

let socket = null;

export const connectSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL);
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = () => socket;

export const onAvailabilityUpdate = (callback) => {
  if (socket) {
    socket.on('availability-update', callback);
  }
};

export const requestAvailabilityUpdate = () => {
  if (socket) {
    socket.emit('request-availability-update');
  }
};

export const notifyTimetableUpdate = () => {
  if (socket) {
    socket.emit('timetable-updated');
  }
};
