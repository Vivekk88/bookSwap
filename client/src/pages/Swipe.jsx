import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Swipe = () => {
  const [books, setBooks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitX, setExitX] = useState(0);

  // Safety check for user
  const userProfile = JSON.parse(localStorage.getItem('userProfile'));
  const userId = userProfile?.user?._id;

  useEffect(() => {
    const fetchBooks = async () => {
      if (!userId) return;
      try {
        const { data } = await axios.get(`http://localhost:5000/api/books/feed/${userId}`);
        setBooks(data);
      } catch (err) {
        console.error("Error fetching books", err);
      }
    };
    fetchBooks();
  }, [userId]);

  const handleSwipe = async (direction, book) => {
    setExitX(direction === 'right' ? 500 : -500);
    
    if (direction === 'right') {
      try {
        const { data } = await axios.post('http://localhost:5000/api/books/swipe', {
          userId: userId,
          bookId: book._id,
          receiverId: book.owner._id,
          type: 'like'
        });

        if (data.match) {
          toast.success("It's a Match! 🎉", { duration: 4000 });
        }
      } catch (err) {
        console.error("Swipe API error");
      }
    }

    // Move to next card after animation
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setExitX(0);
    }, 200);
  };

  if (!books || books.length === 0 || currentIndex >= books.length) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-primary text-accent/50 p-6 text-center">
        <div className="w-20 h-20 bg-soft rounded-full mb-4 flex items-center justify-center opacity-50">
           <Heart size={40} />
        </div>
        <p className="text-xl font-medium">No more books around you!</p>
        <p className="text-sm">Try adding more books or check back later.</p>
      </div>
    );
  }

  const currentBook = books[currentIndex];

  return (
    <div className="h-screen pt-20 flex flex-col items-center justify-center bg-primary overflow-hidden">
      <div className="relative w-[340px] h-[500px]">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentBook._id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ x: exitX, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-white rounded-[2.5rem] shadow-2xl border border-soft overflow-hidden flex flex-col"
          >
            <div className="h-3/4 relative">
              <img 
                src={currentBook.image || "https://via.placeholder.com/400"} 
                alt={currentBook.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white">
                <span className="text-[10px] uppercase tracking-widest font-bold bg-brand px-2 py-1 rounded-md">
                  {currentBook.genre || "Book"}
                </span>
                <h3 className="text-2xl font-bold mt-2">{currentBook.title}</h3>
                <p className="text-sm opacity-80">by {currentBook.author}</p>
              </div>
            </div>
            
            <div className="p-6 bg-white flex-1 flex flex-col justify-center">
               <p className="text-accent/60 text-sm line-clamp-2">
                 Owner: <span className="font-semibold text-accent">{currentBook.owner?.name || "Unknown"}</span>
               </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex gap-8">
        <button 
          onClick={() => handleSwipe('left', currentBook)} 
          className="p-5 bg-white rounded-full shadow-lg text-red-500 hover:scale-110 active:scale-95 transition"
        >
          <X size={28} />
        </button>
        <button 
          onClick={() => handleSwipe('right', currentBook)} 
          className="p-5 bg-accent text-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition border-4 border-white"
        >
          <Heart size={28} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default Swipe;