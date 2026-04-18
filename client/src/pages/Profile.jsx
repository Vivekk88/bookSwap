import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LogOut, Book as BookIcon, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const [myBooks, setMyBooks] = useState([]);
  const userProfile = JSON.parse(localStorage.getItem('userProfile'));
  const user = userProfile.user;

  useEffect(() => {
    const fetchMyBooks = async () => {
      try {
        // Backend se sirf is user ki books lao
        const { data } = await axios.get(`http://localhost:5000/api/books/user/${user._id}`);
        setMyBooks(data);
      } catch (err) {
        console.error("Error fetching your books");
      }
    };
    fetchMyBooks();
  }, [user._id]);

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    toast.success("Logged out successfully");
    window.location.href = '/auth';
  };

  return (
    <div className="pt-24 min-h-screen bg-primary px-6 pb-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Profile Header */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-soft shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-brand text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-lg shadow-brand/20">
              {user.name[0]}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-accent">{user.name}</h1>
              <p className="text-accent/50">{user.email}</p>
              <div className="mt-2 inline-block px-4 py-1 bg-soft rounded-full text-xs font-bold text-accent/70 uppercase tracking-widest">
                Book Lover
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-500 rounded-2xl font-semibold hover:bg-red-500 hover:text-white transition duration-300"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* My Books Section */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-accent flex items-center gap-2">
            <BookIcon className="text-brand" /> My Bookshelves
          </h2>
          <span className="text-sm font-medium text-accent/40">{myBooks.length} Books listed</span>
        </div>

        {myBooks.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-soft rounded-[2rem] p-12 text-center text-accent/40">
            You haven't listed any books yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {myBooks.map((book) => (
              <div key={book._id} className="group relative bg-white rounded-3xl overflow-hidden border border-soft shadow-sm hover:shadow-md transition">
                <img src={book.image} alt={book.title} className="w-full h-48 object-cover group-hover:scale-105 transition duration-500" />
                <div className="p-4">
                  <h4 className="font-bold text-accent truncate">{book.title}</h4>
                  <p className="text-xs text-accent/50">{book.author}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;