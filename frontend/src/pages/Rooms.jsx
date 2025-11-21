// Rooms Page - view all rooms/blocks with filter by building
import React, { useState, useEffect } from 'react';
import { roomService } from '../services/api';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [building, setBuilding] = useState('');
  const [roomType, setRoomType] = useState('');

  const roomTypes = ['classroom', 'lab', 'office'];

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    let result = rooms;

    if (building) {
      result = result.filter(r => r.buildingName === building);
    }

    if (roomType) {
      result = result.filter(r => r.type === roomType);
    }

    setFiltered(result);
  }, [rooms, building, roomType]);

  const fetchRooms = async () => {
    try {
      const response = await roomService.getAll();
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const buildings = [...new Set(rooms.map(r => r.buildingName))];

  return (
    <div className="container">
      <div className="card">
        <h1>Rooms & Blocks</h1>
      </div>

      <div className="card">
        <div className="form-row">
          <div className="input-group">
            <label>Building</label>
            <select value={building} onChange={(e) => setBuilding(e.target.value)}>
              <option value="">All Buildings</option>
              {buildings.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label>Room Type</label>
            <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
              <option value="">All Types</option>
              {roomTypes.map(type => (
                <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : filtered.length === 0 ? (
          <p style={{ color: '#666' }}>No rooms found.</p>
        ) : (
          <>
            <p style={{ marginBottom: '1rem', color: '#666' }}>Showing {filtered.length} room(s)</p>
            <table className="table">
              <thead>
                <tr>
                  <th>Building</th>
                  <th>Room Number</th>
                  <th>Floor</th>
                  <th>Type</th>
                  <th>Capacity</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((room) => (
                  <tr key={room._id}>
                    <td>{room.buildingName}</td>
                    <td>{room.roomNumber}</td>
                    <td>{room.floor}</td>
                    <td><span className="badge badge-primary">{room.type}</span></td>
                    <td>{room.capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
