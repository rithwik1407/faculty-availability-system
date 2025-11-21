// Timetable Page - view timetable with filters by department, day, and time
import React, { useState, useEffect } from 'react';
import { timetableService, facultyService } from '../services/api';

export default function Timetable() {
  const [timetables, setTimetables] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState('');
  const [day, setDay] = useState('');
  const [faculty, setFaculty] = useState([]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const departments = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical'];

  useEffect(() => {
    fetchTimetables();
    fetchFaculty();
  }, []);

  useEffect(() => {
    let result = timetables;

    if (department) {
      result = result.filter(t => t.facultyId?.department === department);
    }

    if (day) {
      result = result.filter(t => t.day === day);
    }

    setFiltered(result);
  }, [timetables, department, day]);

  const fetchTimetables = async () => {
    try {
      const response = await timetableService.getAll();
      setTimetables(response.data);
    } catch (error) {
      console.error('Error fetching timetables:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFaculty = async () => {
    try {
      const response = await facultyService.getAll();
      setFaculty(response.data);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Timetable</h1>
      </div>

      <div className="card">
        <div className="form-row">
          <div className="input-group">
            <label>Department</label>
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label>Day</label>
            <select value={day} onChange={(e) => setDay(e.target.value)}>
              <option value="">All Days</option>
              {days.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : filtered.length === 0 ? (
          <p style={{ color: '#666' }}>No timetable entries found.</p>
        ) : (
          <>
            <p style={{ marginBottom: '1rem', color: '#666' }}>Showing {filtered.length} timetable entry(ies)</p>
            <table className="table">
              <thead>
                <tr>
                  <th>Faculty</th>
                  <th>Department</th>
                  <th>Room</th>
                  <th>Day</th>
                  <th>Time</th>
                  <th>Subject</th>
                  <th>Batch</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tt) => (
                  <tr key={tt._id}>
                    <td>{tt.facultyId?.name}</td>
                    <td><span className="badge badge-primary">{tt.facultyId?.department}</span></td>
                    <td>{tt.roomId?.buildingName} - {tt.roomId?.roomNumber}</td>
                    <td><span className="badge badge-success">{tt.day}</span></td>
                    <td>{tt.startTime} - {tt.endTime}</td>
                    <td>{tt.subject}</td>
                    <td>{tt.batch}</td>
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
