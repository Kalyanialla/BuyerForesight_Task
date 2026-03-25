import React from 'react';
import { Routes,Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import UserDetail from './UserDetail';
import './App.css';

function App() {
  return (
   
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/:id" element={<UserDetail />} />
      </Routes>
    
  );
}

export default App;

