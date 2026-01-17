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
    return (
        <div className="bg-neutral-950 text-white min-h-screen selection:bg-pink-500 selection:text-white">

            {/* Navbar */}
            <nav className="flex justify-between items-center px-6 md:px-12 py-6 backdrop-blur-lg bg-black/30 fixed w-full z-50 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                        <Gift className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">Gift a Scene</h1>
                </div>
                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
                    <a href="#" className="hover:text-white transition">Experiences</a>
                    <a href="#" className="hover:text-white transition">How it Works</a>
                    <a href="#" className="hover:text-white transition">Reviews</a>
                </div>
                <button className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition">
                    Get Started
                </button>
            </nav>

            {/* Hero */}
            <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-neutral-950">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-sm font-medium">
                        ✨ Meaningful gifting reimagined
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl mx-auto leading-[1.1]">
                        Give Memories, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                            Not Just Things.
                        </span>
                    </h1>

                    <p className="text-gray-400 mt-8 max-w-xl mx-auto text-lg leading-relaxed">
                        Stop giving clutter. Start gifting experiences that turn into lifelong memories. Book curated moments in seconds.
                    </p>

                    <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
                        <button className="bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-pink-700 hover:scale-105 transition duration-300 shadow-lg shadow-pink-600/20">
                            Explore Experiences
                        </button>
                        <button className="bg-white/10 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition backdrop-blur-sm">
                            View Demo
                        </button>
                    </div>
                </motion.div>
            </section>

            {/* How It Works */}
            <section className="py-24 px-6 md:px-12 bg-neutral-950">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeIn}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
                    <p className="text-gray-400 mt-4">Three simple steps to the perfect gift.</p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                >
                    {[
                        { icon: <Gift className="w-6 h-6" />, title: "Curate", desc: "Browse our hand-picked collection of premium local experiences." },
                        { icon: <Sparkles className="w-6 h-6" />, title: "Personalize", desc: "Add a video message and custom digital wrapping." },
                        { icon: <Star className="w-6 h-6" />, title: "Delight", desc: "Instant or scheduled delivery for the perfect surprise." },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                            className="bg-neutral-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/20 transition duration-300 group"
                        >
                            <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center mb-6 text-pink-500 group-hover:scale-110 transition duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Popular Experiences (Cards) */}
            <section className="py-24 px-6 md:px-12 bg-neutral-900/30">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold">Trending Now</h2>
                            <p className="text-gray-400 mt-2">The most gifted experiences this week.</p>
                        </div>
                        <button className="hidden md:block text-pink-500 font-medium hover:text-pink-400 transition">View all →</button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Sunset Pottery", price: "$45", color: "from-orange-500/20 to-pink-500/20" },
                            { title: "Jazz & Dining", price: "$120", color: "from-purple-500/20 to-blue-500/20" },
                            { title: "City Helicopter Ride", price: "$299", color: "from-blue-500/20 to-teal-500/20" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-neutral-900 border border-white/5"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-50 group-hover:opacity-70 transition duration-500`} />
                                <div className="absolute inset-0 flex flex-col justify-end p-8">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition duration-300">
                                        <span className="bg-white/10 backdrop-blur-md text-xs font-semibold px-3 py-1 rounded-full text-white/90">
                                            Bestseller
                                        </span>
                                        <h3 className="text-2xl font-bold mt-3 mb-1">{item.title}</h3>
                                        <p className="text-white/70">{item.price} / person</p>
                                        <button className="mt-4 w-full bg-white text-black py-3 rounded-xl font-semibold opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-4 group-hover:translate-y-0">
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-6 md:px-12 bg-neutral-950">
                <h2 className="text-center text-3xl font-bold mb-16">Loved by Gifters</h2>
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {[
                        { text: "I was struggling to find a gift for my sister. The pottery class was a huge hit!", user: "Sarah J." },
                        { text: "Seamless booking and the presentation was beautiful. Highly recommend.", user: "Mark T." }
                    ].map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-neutral-900 p-8 rounded-2xl relative"
                        >
                            <Quote className="absolute top-8 right-8 text-neutral-800 w-10 h-10" />
                            <div className="flex gap-1 mb-4 text-yellow-500">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-lg text-gray-300 mb-6 relative z-10">"{t.text}"</p>
                            <p className="font-semibold text-pink-500">{t.user}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Newsletter / CTA */}
            <section className="py-24 px-6 text-center">
                <div className="max-w-3xl mx-auto bg-gradient-to-r from-pink-900/20 to-purple-900/20 border border-pink-500/20 p-12 rounded-3xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-4">Never Give a Boring Gift Again</h2>
                        <p className="text-gray-400 mb-8">Join 10,000+ others discovering unique experiences.</p>
                        <div className="flex gap-2 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-black/30 border border-white/10 rounded-full px-6 py-3 focus:outline-none focus:border-pink-500 transition"
                            />
                            <button className="bg-pink-600 px-6 py-3 rounded-full font-semibold hover:bg-pink-700 transition">
                                <Mail className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-10 text-center text-gray-500 border-t border-white/5 bg-neutral-950 text-sm">
                <div className="flex justify-center gap-6 mb-8">
                    <a href="#" className="hover:text-pink-500 transition">Instagram</a>
                    <a href="#" className="hover:text-pink-500 transition">Twitter</a>
                    <a href="#" className="hover:text-pink-500 transition">LinkedIn</a>
                </div>
                <p>© 2026 Gift a Scene. All rights reserved.</p>
            </footer>
        </div>
    );
}
