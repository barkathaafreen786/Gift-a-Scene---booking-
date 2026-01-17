import mongoose from 'mongoose';

const sceneSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    price: Number,
    image: String,
    isFree: { type: Boolean, default: false },
    location: String,
    duration: String,
    rating: Number,
    createdAt: { type: Date, default: Date.now }
});

export const Scene = mongoose.model('Scene', sceneSchema);
