import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flame, MessageCircle, User, PlusCircle } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/swipe', icon: <Flame />, label: 'Discover' },
    { path: '/matches', icon: <MessageCircle />, label: 'Matches' },
    { path: '/add-book', icon: <PlusCircle />, label: 'List Book' },
    { path: '/profile', icon: <User />, label: 'Profile' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-soft z-50 px-6">
      <div className="max-w-4xl mx-auto h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black text-brand tracking-tighter">
          BOOK<span className="text-accent">SWAP</span>
        </Link>

        {/* Links */}
        <div className="flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-colors ${
                location.pathname === item.path ? 'text-brand' : 'text-accent/40 hover:text-accent'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;