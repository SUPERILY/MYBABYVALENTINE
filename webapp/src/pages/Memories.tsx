import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FloatingHearts from '../components/FloatingHearts';
import FlowerPop from '../components/FlowerPop';
import { memoryImages } from '../data/mockData';

const Memories: React.FC = () => {
    return (
        <div className="min-h-screen bg-warm-cream pb-24 relative overflow-hidden">
            {/* Playful Background */}
            <FloatingHearts />
            <FlowerPop />

            <header className="pt-12 pb-16 px-6 max-w-7xl mx-auto relative z-10">
                <nav className="flex items-center justify-between mb-12">
                    <Link to="/" className="flex items-center text-deep-burgundy font-medium hover:opacity-80 transition-opacity bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                        <span className="material-icons mr-2">arrow_back</span>
                        Back to Home
                    </Link>
                </nav>

                <div className="text-center">
                    <h1 className="font-serif text-5xl md:text-6xl text-deep-burgundy font-bold mb-4 drop-shadow-sm">
                        Cherished Memories
                    </h1>
                    <div className="w-24 h-1 bg-deep-burgundy/20 mx-auto rounded-full"></div>
                    <p className="mt-6 text-gentle-gray max-w-lg mx-auto italic font-medium">
                        Every picture tells a story of the magic we share.
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {memoryImages.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group overflow-hidden rounded-3xl shadow-lg bg-white p-2 border-2 border-soft-rose/20"
                        >
                            <img
                                src={img.url}
                                alt={img.caption}
                                className="w-full h-auto rounded-2xl transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-deep-burgundy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                <p className="text-white font-serif italic text-lg leading-snug">
                                    {img.caption}
                                </p>
                            </div>
                            <div className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="material-icons">favorite</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>

            <div className="mt-20 text-center relative z-10">
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="inline-block p-6 bg-white/50 backdrop-blur-sm rounded-full border-2 border-soft-rose/50"
                >
                    <span className="material-icons text-deep-burgundy text-5xl">auto_awesome</span>
                </motion.div>
                <p className="mt-6 text-deep-burgundy font-serif italic text-xl">And so many more to come...</p>
            </div>
        </div>
    );
};

export default Memories;
