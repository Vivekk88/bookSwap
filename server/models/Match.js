import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
    users: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Dono users ki ID
    books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }], // Dono books ki ID
}, { timestamps: true });

export default mongoose.model('Match', matchSchema);