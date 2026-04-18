import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js' ;
import bookRoutes from './routes/bookRoutes.js' ;
import User from './models/User.js';
import { Server } from 'socket.io';
import http from 'http';
import Message from './models/Message.js';

dotenv.config();

const app = express();
const server = http.createServer(app); // Server create kiya socket ke liye
const io = new Server(server, {
    cors: { origin: "http://localhost:5173" }
});

const PORT = process.env.PORT || 5000;

//MIDDLEWARES hai yha par 
app.use(express.json()); // JSON data handle karne ke liye
app.use(cors({
    origin: 'http://localhost:5173' ,
    credentials: true
})); // Frontend-Backend communication ke liye


//Routes yaha bana diye 
app.use('/api/auth' , authRoutes) ;
app.use('/api/books' , bookRoutes) ;


// Socket Logic
io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("join_chat", (data) => {
        socket.join(data); // Match ID as room
    });

   socket.on("send_message", async (data) => {
    try {
        // Database mein save karo
        const newMessage = new Message({
            matchId: data.room,
            sender: data.author,
            text: data.text,
            time: data.time
        });
        await newMessage.save();

        // Baaki logo ko bhejo
        socket.to(data.room).emit("receive_message", data);
    } catch (err) {
        console.log("Chat save error:", err);
    }
});

    socket.on("disconnect", () => console.log("User Disconnected"));
});

// DHAYAN DEIN: app.listen ki jagah server.listen use karna hai
// server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Test Route
app.get('/', (req, res) => {
    res.send('Book Swap APP is running...');
});



// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB") ;
        server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.log(err));