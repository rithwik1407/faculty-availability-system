// Login Page - simple login redirect
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>Admin Authentication</h1>
        <p style={{ marginBottom: '1rem', color: '#666' }}>
          Please go to the Upload Timetable page to login and upload timetable data.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/upload')}
        >
          Go to Upload Page
        </button>
      </div>
    </div>
  );
}
