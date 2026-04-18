import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import Swipe from './pages/Swipe'; 
import AddBook from './pages/AddBook'; 
import Profile from './pages/Profile'; // Real Profile import
import Matches from './pages/Matches'; // Matches import zaroori hai
import Chat from './pages/Chat';

function App() {
  // Check if user is logged in
  const user = localStorage.getItem('userProfile');

  return (
    <Router>
      <div className="min-h-screen bg-primary">
        <Toaster position="top-center" reverseOrder={false} />
        
        {/* Navbar tabhi dikhega jab user logged in ho */}
        {user && <Navbar />}

        <Routes>
          {/* Auth Route */}
          <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/swipe" />} />
          
          {/* Protected Routes */}
          <Route path="/swipe" element={user ? <Swipe /> : <Navigate to="/auth" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/auth" />} />
          <Route path="/add-book" element={user ? <AddBook /> : <Navigate to="/auth" />} /> 
          <Route path="/matches" element={user ? <Matches /> : <Navigate to="/auth" />} />
          <Route path="/chat/:matchId" element={user ? <Chat /> : <Navigate to="/auth" />} />
          {/* Default Route */}
          <Route path="/" element={<Navigate to={user ? "/swipe" : "/auth"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;