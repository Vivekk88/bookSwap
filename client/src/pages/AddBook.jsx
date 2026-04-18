import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const AddBook = () => {
  const [bookData, setBookData] = useState({ title: '', author: '', genre: '', image: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('userProfile'));
    
    try {
      await axios.post('http://localhost:5000/api/books/add', { 
        ...bookData, 
        ownerId: user.user._id // Backend expects ownerId
      });
      toast.success("Book added successfully!");
      setBookData({ title: '', author: '', genre: '', image: '' });
    } catch (err) {
      toast.error("Failed to add book");
    }
  };

  return (
    <div className="pt-28 min-h-screen flex items-center justify-center px-4 bg-primary">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-sm border border-soft">
        <h2 className="text-2xl font-bold text-accent mb-6 text-center">List Your Book</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Book Title" required
            className="w-full p-4 bg-primary rounded-xl outline-none ring-1 ring-soft focus:ring-brand transition"
            onChange={(e) => setBookData({...bookData, title: e.target.value})}
            value={bookData.title}
          />
          <input 
            type="text" placeholder="Author" required
            className="w-full p-4 bg-primary rounded-xl outline-none ring-1 ring-soft focus:ring-brand transition"
            onChange={(e) => setBookData({...bookData, author: e.target.value})}
            value={bookData.author}
          />
          <input 
            type="text" placeholder="Genre (e.g. Sci-Fi, Thriller)" 
            className="w-full p-4 bg-primary rounded-xl outline-none ring-1 ring-soft focus:ring-brand transition"
            onChange={(e) => setBookData({...bookData, genre: e.target.value})}
            value={bookData.genre}
          />
         <input 
  type="text" placeholder="Image URL" required // <--- Yahan required add karo
  className="w-full p-4 bg-primary rounded-xl outline-none ring-1 ring-soft focus:ring-brand transition"
  onChange={(e) => setBookData({...bookData, image: e.target.value})}
  value={bookData.image}
/>
          <button className="w-full py-4 bg-brand text-white rounded-xl font-bold hover:opacity-90 transition shadow-lg shadow-brand/20">
            Post Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;