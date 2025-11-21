// Faculty List Page - view all faculty with search and filter by department
import React, { useState, useEffect } from 'react';
import { facultyService } from '../services/api';

export default function FacultyList() {
  const [faculty, setFaculty] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');

  const departments = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical'];

  useEffect(() => {
    fetchFaculty();
  }, []);

  useEffect(() => {
    let result = faculty;

    if (search) {
      result = result.filter(f =>
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        f.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (department) {
      result = result.filter(f => f.department === department);
    }

    setFiltered(result);
  }, [faculty, search, department]);

  const fetchFaculty = async () => {
    try {
      const response = await facultyService.getAll();
      setFaculty(response.data);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Faculty List</h1>
      </div>

      <div className="card">
        <div className="form-row">
          <div className="input-group">
            <label>Search (Name / ID / Email)</label>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Department</label>
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : filtered.length === 0 ? (
          <p style={{ color: '#666' }}>No faculty members found.</p>
        ) : (
          <>
            <p style={{ marginBottom: '1rem', color: '#666' }}>Showing {filtered.length} faculty member(s)</p>
            <table className="table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((f) => (
                  <tr key={f._id}>
                    <td>{f.employeeId}</td>
                    <td>{f.name}</td>
                    <td><span className="badge badge-primary">{f.department}</span></td>
                    <td>{f.designation}</td>
                    <td>{f.email}</td>
                    <td>{f.phone}</td>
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
