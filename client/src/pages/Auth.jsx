import React, { useState } from 'react';
import axios from 'axios';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    try {
      const { data } = await axios.post(`http://localhost:5000${endpoint}`, formData);
      localStorage.setItem('userProfile', JSON.stringify(data));
      window.location.href = '/swipe';
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-sm border border-soft">
        <h2 className="text-3xl font-bold text-accent mb-2 text-center">
          {isLogin ? 'Welcome Back' : 'Join the Club'}
        </h2>
        <p className="text-accent/50 text-center mb-8">Swap books, find your kind of people.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" placeholder="Full Name" 
              className="w-full p-4 bg-primary rounded-xl border-none ring-1 ring-soft focus:ring-2 focus:ring-brand outline-none transition"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          )}
          <input 
            type="email" placeholder="Email Address" 
            className="w-full p-4 bg-primary rounded-xl border-none ring-1 ring-soft focus:ring-2 focus:ring-brand outline-none transition"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-4 bg-primary rounded-xl border-none ring-1 ring-soft focus:ring-2 focus:ring-brand outline-none transition"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button className="w-full py-4 bg-accent text-white rounded-xl font-semibold hover:bg-brand transition duration-300 shadow-lg shadow-brand/10">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-accent/60">
          {isLogin ? "Don't have an account?" : "Already a member?"} 
          <span className="text-brand font-bold cursor-pointer ml-1" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;