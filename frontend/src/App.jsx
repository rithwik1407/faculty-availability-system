// Main App - React Router setup and entry point
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import FacultyList from './pages/FacultyList';
import Rooms from './pages/Rooms';
import Timetable from './pages/Timetable';
import Upload from './pages/Upload';
import Login from './pages/Login';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faculty" element={<FacultyList />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
