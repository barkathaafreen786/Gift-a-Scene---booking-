import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Scene } from './models/Scene.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
// Connect to a local instance by default if no env var is present
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gift-a-scene';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes

// GET all scenes
app.get('/api/scenes', async (req, res) => {
    try {
        const scenes = await Scene.find();
        res.json(scenes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Seed Database (Helper route to quickly add the free pottery scene)
app.get('/api/seed', async (req, res) => {
    try {
        // Check if data exists
        const count = await Scene.countDocuments();
        if (count > 0) {
            return res.json({ message: 'Database already has data. Skipping seed.' });
        }

        const initialScenes = [
            {
                title: "Ceramic Pottery Workshop",
                description: "Experience the calming art of pottery. As Dr. Swati Anand says, 'The whole experience from booking to the actual session was so seamless and fun.' Perfect for beginners.",
                price: 0,
                isFree: true,
                image: "https://images.unsplash.com/photo-1565193566173-0aa8d8d77916?q=80&w=800&auto=format&fit=crop",
                location: "Chennai Art Studio",
                duration: "2 Hours",
                rating: 4.9
            },
            {
                title: "Lazer Tag Arena",
                description: "Abandon the boring movie nights! Team up for an adrenaline-pumping Lazer Tag battle. Recommended by Team Amazon Chennai.",
                price: 550,
                isFree: false,
                image: "https://images.unsplash.com/photo-1510279728448-4cb506bb07e1?q=80&w=800&auto=format&fit=crop",
                location: "Funcity, Chennai",
                duration: "1 Hour",
                rating: 4.8
            },
            {
                title: "Coastal Water Sports",
                description: "Ride the waves with Jet Skis and Kayaking. A thrilling outdoor experience for groups and adventure seekers.",
                price: 1200,
                isFree: false,
                image: "https://images.unsplash.com/photo-1544551763-8dd4013c063f?q=80&w=800&auto=format&fit=crop",
                location: "ECR Beach",
                duration: "3 Hours",
                rating: 4.7
            },
            {
                title: "VR Gaming Experience",
                description: "Step into the future with our state-of-the-art Virtual Reality gaming zones. A visual spectacle for tech enthusiasts and gamers.",
                price: 800,
                isFree: false,
                image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=800&auto=format&fit=crop",
                location: "VR Mall, Chennai",
                duration: "1.5 Hours",
                rating: 4.6
            }
        ];

        await Scene.create(initialScenes);
        res.json({ message: '✅ Database seeded successfully with Free Pottery Scene!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
