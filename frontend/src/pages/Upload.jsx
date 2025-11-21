// Upload Timetable Page - upload timetable from JSON file with authentication
import React, { useState } from 'react';
import { authService, timetableService } from '../services/api';

export default function Upload() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [jsonData, setJsonData] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await authService.login(username, password);
      setToken(response.data.token);
      localStorage.setItem('token', response.data.token);
      setMessage('Login successful!');
      setUsername('');
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token');
    setMessage('Logged out');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setJsonData(event.target.result);
    };
    reader.readAsText(file);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const data = JSON.parse(jsonData);
      if (!Array.isArray(data)) {
        throw new Error('JSON must be an array of timetable entries');
      }
      const response = await timetableService.bulkImport(data);
      setMessage(`Successfully imported ${response.data.count} timetable entries!`);
      setJsonData('');
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Upload Timetable</h1>
      </div>

      {message && <div className="card" style={{ background: '#dcfce7', color: '#166534' }}>{message}</div>}
      {error && <div className="card" style={{ background: '#fee2e2', color: '#991b1b' }}>{error}</div>}

      {!token ? (
        <div className="card">
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button className="btn btn-primary" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
        </div>
      ) : (
        <div className="card">
          <h2>Upload Timetable Data</h2>
          <p style={{ marginBottom: '1rem', color: '#666' }}>Logged in as admin. Select a JSON file to upload.</p>
          
          <form onSubmit={handleUpload}>
            <div className="input-group">
              <label>Select JSON File (Optional - or paste below)</label>
              <input
                type="file"
                accept=".json"
                onChange={handleFileChange}
              />
            </div>
            <div className="input-group">
              <label>JSON Preview</label>
              <textarea
                value={jsonData}
                onChange={(e) => setJsonData(e.target.value)}
                placeholder="File content or paste JSON array..."
                rows="8"
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-success" disabled={loading || !jsonData}>
                {loading ? 'Uploading...' : 'Upload Timetable'}
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </form>

          <div style={{ marginTop: '2rem', padding: '1rem', background: '#f3f4f6', borderRadius: '6px' }}>
            <h3>JSON Format Example:</h3>
            <pre style={{ fontSize: '0.875rem', overflow: 'auto' }}>
{`[
  {
    "facultyId": "ObjectId",
    "roomId": "ObjectId",
    "day": "Monday",
    "startTime": "09:00",
    "endTime": "10:30",
    "subject": "Data Structures",
    "batch": "CSE-B1"
  }
]`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
