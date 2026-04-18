import express from 'express';
import Book from '../models/Book.js';
import User from '../models/User.js' ;
import Match from '../models/Match.js' ;
import Message from '../models/Message.js';

const router = express.Router();

// User trying to Add a book
router.post('/add', async (req, res) => {
    try {
        const { title, author, description, genre, image, ownerId } = req.body;
        const newBook = new Book({ title, author, description, genre, image, owner: ownerId });
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        console.error("Error adding book:", error); 
        res.status(500).json({ message: "Error adding book" });
    }
});


// Sirf ek particular user ki books fetch karne ke liye
router.get('/user/:userId', async (req, res) => {
    try {
        const books = await Book.find({ owner: req.params.userId });
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user books" });
    }
});

// Get all books for swiping (excluding your own)
router.get('/feed/:userId', async (req, res) => {
    try {
        const books = await Book.find({ owner: { $ne: req.params.userId } }).populate('owner', 'name profilePic');
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books" });
    }
});

router.get('/matches/:userId', async (req, res) => {
    try {
        const matches = await Match.find({ users: req.params.userId }).populate('users', 'name email');
        res.status(200).json(matches);
    } catch (error) {
        res.status(500).json({ message: "Error fetching matches" });
    }
});

// server/routes/bookRoutes.js
router.get('/messages/:matchId', async (req, res) => {
    try {
        // matchId ke hisaab se saare purane messages nikalo
        const messages = await Message.find({ matchId: req.params.matchId }).sort({ createdAt: 1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages" });
    }
});

//ye bhai match like dislike lauda lehsan ke liye hai
router.post('/swipe', async (req, res) => {
    try {
        const { userId, bookId, receiverId, type } = req.body;

        if (type === 'like') {
            // 1. Current user ki likedBooks list update karo
            await User.findByIdAndUpdate(userId, { $addToSet: { likedBooks: bookId } });

            // 2. Check karo: Kya receiver ne hamari koi book pehle se like ki hai?
            // Iske liye hum receiver ki likedBooks check karenge
            const receiver = await User.findById(receiverId);
            
            // Mere (userId) ki books fetch karo check karne ke liye
            const myBooks = await Book.find({ owner: userId });
            const myBookIds = myBooks.map(b => b._id.toString());

            // Check if receiver liked ANY of my books
            const hasLikedMe = receiver.likedBooks.some(id => myBookIds.includes(id.toString()));

            if (hasLikedMe) {
                // Check if match already exists to avoid duplicates
                const existingMatch = await Match.findOne({ users: { $all: [userId, receiverId] } });
                
                if (!existingMatch) {
                    const newMatch = new Match({
                        users: [userId, receiverId],
                        books: [bookId] 
                    });
                    await newMatch.save();
                    return res.status(200).json({ message: "It's a Match!", match: true, newMatch });
                }
            }
        }
        res.status(200).json({ message: "Liked", match: false });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Swipe error" });
    }
});

export default router;