import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Gift, Star, Sparkles, Quote, Mail } from "lucide-react";

const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

export default function App() {
    const [scenes, setScenes] = useState([]);

    useEffect(() => {
        const fetchScenes = async () => {
            try {
                // Try to seed first (just for demo purposes to ensure data exists)
                await fetch('http://localhost:5000/api/seed').catch(() => { });

                const response = await fetch('http://localhost:5000/api/scenes');
                if (response.ok) {
                    const data = await response.json();
                    setScenes(data);
                } else {
                    throw new Error("Server error");
                }
            } catch (error) {
                console.error("Failed to fetch scenes (Backend might be down). Using fallback data.");
                // Fallback data so the landing page works Standalone
                setScenes([
                    {
                        title: "Ceramic Pottery Workshop",
                        description: "Experience the calming art of pottery. As Dr. Swati Anand says, 'The whole experience was seamless and fun.'",
                        price: 0,
                        isFree: true,
                        image: "https://images.unsplash.com/photo-1565193566173-0aa8d8d77916?q=80&w=800&auto=format&fit=crop",
                        location: "Chennai Art Studio",
                        duration: "2 Hours",
                        rating: 4.9
                    },
                    {
                        title: "Lazer Tag Arena",
                        description: "Abandon the boring movie nights! Team up for an adrenaline-pumping Lazer Tag battle.",
                        price: 550,
                        isFree: false,
                        image: "https://images.unsplash.com/photo-1510279728448-4cb506bb07e1?q=80&w=800&auto=format&fit=crop",
                        location: "Funcity, Chennai",
                        duration: "1 Hour",
                        rating: 4.8
                    },
                    {
                        title: "Coastal Water Sports",
                        description: "Ride the waves with Jet Skis and Kayaking. A thrilling outdoor experience for groups.",
                        price: 1200,
                        isFree: false,
                        image: "https://images.unsplash.com/photo-1544551763-8dd4013c063f?q=80&w=800&auto=format&fit=crop",
                        location: "ECR Beach",
                        duration: "3 Hours",
                        rating: 4.7
                    },
                    {
                        title: "VR Gaming Experience",
                        description: "Step into the future with our state-of-the-art Virtual Reality gaming zones.",
                        price: 800,
                        isFree: false,
                        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=800&auto=format&fit=crop",
                        location: "VR Mall, Chennai",
                        duration: "1.5 Hours",
                        rating: 4.6
                    }
                ]);
            }
        };

        fetchScenes();
    }, []);

    return (
        <div className="bg-slate-50 text-slate-900 min-h-screen font-sans selection:bg-purple-500 selection:text-white">

            {/* Navbar */}
            <nav className="flex justify-between items-center px-6 md:px-12 py-5 fixed w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 text-white">
                        <Gift className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-900 to-slate-800">Scene</span>
                </div>
                <div className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
                    <a href="#" className="hover:text-purple-600 transition duration-300">Experiences</a>
                    <a href="#" className="hover:text-purple-600 transition duration-300">Gifting</a>
                    <a href="#" className="hover:text-purple-600 transition duration-300">Corporate</a>
                </div>
                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition duration-300 shadow-xl shadow-slate-900/10">
                    Gift a Scene
                </button>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden bg-white">
                {/* Background Effects */}
                <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_0%,_#fdf4ff_0%,_#ffffff_60%)] opacity-80" />
                <div className="absolute w-[600px] h-[600px] bg-pink-400/10 rounded-full blur-[120px] -top-20 -right-20 animate-pulse" />
                <div className="absolute w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[100px] bottom-0 -left-20" />

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    className="relative z-10 max-w-5xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-purple-200 bg-purple-50 text-purple-700 text-xs font-bold tracking-wider uppercase shadow-sm">
                        <Sparkles className="w-3 h-3 fill-purple-700" />
                        The Ultimate Gifting Experience
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1] text-slate-900">
                        Gift an <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-red-500">Unforgettable</span><br />
                        Scene Today.
                    </h1>

                    <p className="text-slate-500 text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                        Don't just give a gift. Give a memory. From pottery workshops to adrenaline-pumping adventures.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition duration-300 shadow-xl shadow-purple-600/30">
                            Explore Collections
                        </button>
                        <button className="bg-white border border-slate-200 text-slate-700 px-10 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition duration-300 shadow-sm">
                            How It Works
                        </button>
                    </div>
                </motion.div>
            </section>

            {/* Trending Experiences */}
            <section className="py-32 px-6 md:px-12 bg-slate-50 relative z-20">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">Trending in Chennai</h2>
                            <p className="text-slate-500 text-lg font-medium">Curated experiences loved by locals.</p>
                        </div>
                        <button className="text-purple-600 font-bold hover:text-purple-700 transition flex items-center gap-2 group">
                            View All Experiences <span className="text-xl group-hover:translate-x-1 transition">→</span>
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {scenes.length === 0 ? (
                            // Loading Skeletons
                            [...Array(4)].map((_, i) => (
                                <div key={i} className="aspect-[3/4] bg-slate-200 rounded-3xl animate-pulse" />
                            ))
                        ) : (
                            scenes.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group relative h-[450px] bg-white rounded-3xl overflow-hidden cursor-pointer shadow-lg shadow-purple-900/5 border border-white hover:shadow-2xl hover:shadow-purple-900/10 transition-all duration-300"
                                >
                                    <div className="h-3/5 overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="p-6 flex flex-col justify-between h-2/5 md:h-2/5">
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            {item.isFree ? (
                                                <span className="bg-emerald-400 text-white shadow-lg shadow-emerald-500/20 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                                                    Free
                                                </span>
                                            ) : (
                                                <span className="bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide shadow-sm">
                                                    Premium
                                                </span>
                                            )}
                                            <div className="bg-white/90 backdrop-blur-md px-2 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                                                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                                                <span className="text-xs font-bold text-slate-800">{item.rating || "4.8"}</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col h-full justify-between">
                                            <div>
                                                <h3 className="text-xl font-bold mb-2 leading-tight text-slate-900 line-clamp-2">{item.title}</h3>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                                    <span>{item.duration || "2 Hours"}</span>
                                                    <span className="text-slate-300">•</span>
                                                    <span>{item.location || "Chennai"}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <span className="text-lg font-bold text-slate-900">
                                                    {item.isFree ? "Free" : `₹${item.price}`}
                                                </span>
                                                <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-900/20">
                                                    Book
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-32 px-6 md:px-12 bg-white border-t border-slate-100">
                <h2 className="text-center text-4xl font-bold mb-16 text-slate-900">What People Say</h2>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {[
                        {
                            text: "Every team outing was the same, movies or dinner. Scene made it so easy to book Lazer Tag and Water sports. It was absolute fun.",
                            user: "Team Amazon Chennai",
                            role: "Corporate Outing"
                        },
                        {
                            text: "Always wanted to try my hands at pottery. When I came across 'Scene', it made the first step easy. The whole experience was seamless and fun.",
                            user: "Dr. Swati Anand",
                            role: "Pottery Enthusiast"
                        }
                    ].map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 p-10 rounded-3xl relative shadow-lg shadow-purple-900/5 border border-slate-100"
                        >
                            <Quote className="absolute top-8 right-8 text-purple-200 w-12 h-12" />
                            <div className="flex gap-1 mb-6 text-amber-500">
                                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                            </div>
                            <p className="text-xl text-slate-700 mb-8 relative z-10 leading-relaxed">"{t.text}"</p>
                            <div>
                                <p className="font-bold text-slate-900">{t.user}</p>
                                <p className="text-sm text-purple-600 font-bold uppercase tracking-wider">{t.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Newsletter / CTA */}
            <section className="py-24 px-6 text-center bg-slate-50">
                <div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-700 to-pink-600 p-12 md:p-16 rounded-[2.5rem] relative overflow-hidden shadow-2xl shadow-purple-900/30">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    {/* Decorative Circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-16 -mb-16"></div>

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Never Give a Boring Gift Again.</h2>
                        <p className="text-purple-100 text-lg mb-10 max-w-lg mx-auto font-medium">Join 10,000+ others discovering unique experiences in Chennai.</p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-white/90 backdrop-blur-md border-0 text-slate-900 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-purple-300 transition placeholder:text-slate-400 font-medium"
                            />
                            <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition shadow-lg">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-10 text-center text-slate-500 border-t border-slate-200 bg-white text-sm font-medium">
                <div className="flex justify-center gap-8 mb-8">
                    <a href="#" className="hover:text-purple-600 transition">Instagram</a>
                    <a href="#" className="hover:text-purple-600 transition">Twitter</a>
                    <a href="#" className="hover:text-purple-600 transition">LinkedIn</a>
                </div>
                <p>© 2026 Gift a Scene. All rights reserved.</p>
            </footer>
        </div>
    );
}
