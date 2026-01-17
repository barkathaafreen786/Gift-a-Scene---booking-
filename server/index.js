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
                title: "Sunset Pottery Workshop",
                description: "Experience the calming art of pottery as you shape clay into beautiful forms during the golden hour. Includes all materials and a free firing session.",
                price: 0,
                isFree: true,
                image: "https://images.unsplash.com/photo-1565193566173-0aa8d8d77916?q=80&w=800&auto=format&fit=crop",
                location: "Downtown Art Studio",
                duration: "2 Hours",
                rating: 4.9
            },
            {
                title: "Jazz & Dining Night",
                description: "A premium evening of smooth jazz and gourmet dining. Perfect for couples or intimate gatherings.",
                price: 120,
                isFree: false,
                image: "https://images.unsplash.com/photo-1514525253440-b393452e8d03?q=80&w=800&auto=format&fit=crop",
                location: "The Blue Note Club",
                duration: "3 Hours",
                rating: 4.8
            },
            {
                title: "City Helicopter Tour",
                description: "See the skyline like never before. 30-minute private helicopter ride over the city's most iconic landmarks.",
                price: 299,
                isFree: false,
                image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=800&auto=format&fit=crop",
                location: "City Heliport",
                duration: "30 Mins",
                rating: 5.0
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
