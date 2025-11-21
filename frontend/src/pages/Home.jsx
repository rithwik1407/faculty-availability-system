// Home Page - displays available faculty at current time with real-time updates
import React, { useState, useEffect } from 'react';
import { timetableService } from '../services/api';
import { connectSocket, onAvailabilityUpdate, requestAvailabilityUpdate } from '../services/socket';

export default function Home() {
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDay, setCurrentDay] = useState('');
  const [stats, setStats] = useState({ total: 0, availableCount: 0 });

  useEffect(() => {
    connectSocket();
    fetchAvailable();
    
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
      setCurrentDay(new Date().toLocaleDateString('en-US', { weekday: 'long' }));
      requestAvailabilityUpdate();
    }, 30000);

    onAvailabilityUpdate((data) => {
      setAvailable(data.availableFaculty);
      setStats({ total: data.totalFaculty, availableCount: data.availableCount });
      setCurrentTime(data.currentTime);
      setCurrentDay(data.currentDay);
    });

    return () => clearInterval(timer);
  }, []);

  const fetchAvailable = async () => {
    try {
      const response = await timetableService.getAvailableNow();
      setAvailable(response.data.availableFaculty);
      setStats({
        total: response.data.totalFaculty,
        availableCount: response.data.availableCount
      });
      setCurrentTime(response.data.currentTime);
      setCurrentDay(response.data.currentDay);
    } catch (error) {
      console.error('Error fetching available faculty:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome to Faculty Availability Tracking System</h1>
        <p style={{ marginTop: '1rem', color: '#666' }}>
          Real-time availability information for faculty members
        </p>
      </div>

      <div className="card">
        <h2>Current Status</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ background: '#f3f4f6', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>Current Day</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{currentDay}</div>
          </div>
          <div style={{ background: '#f3f4f6', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>Current Time</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{currentTime}</div>
          </div>
          <div style={{ background: '#f3f4f6', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>Total Faculty</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{stats.total}</div>
          </div>
          <div style={{ background: '#dcfce7', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: '#166534', marginBottom: '0.5rem' }}>Available Now</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>{stats.availableCount}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Available Faculty Members</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : available.length === 0 ? (
          <p style={{ color: '#666' }}>No faculty members available at this time.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {available.map((faculty) => (
                <tr key={faculty._id}>
                  <td>{faculty.name}</td>
                  <td><span className="badge badge-primary">{faculty.department}</span></td>
                  <td>{faculty.designation}</td>
                  <td>{faculty.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
