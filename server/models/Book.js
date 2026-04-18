import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    description: { type: String },
    genre: { type: String },
    condition: { type: String, enum: ['New', 'Good', 'Used'], default: 'Good' },
    image: { type: String, required: false }, // Book ki photo
    isSwapped: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Book', bookSchema);