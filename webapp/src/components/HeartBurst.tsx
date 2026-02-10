import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HeartBurst: React.FC = () => {
    const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

    const triggerBurst = () => {
        const newHearts = Array.from({ length: 12 }).map((_, i) => ({
            id: Date.now() + i,
            x: (Math.random() - 0.5) * 300, // Spread range
            y: (Math.random() - 0.5) * 300,
        }));
        setHearts(newHearts);
        setTimeout(() => setHearts([]), 1500);
    };

    return (
        <div className="relative flex flex-col items-center gap-4">
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={triggerBurst}
                className="bg-white/80 backdrop-blur-md border-2 border-deep-burgundy/20 px-8 py-3 rounded-full text-deep-burgundy font-serif italic text-xl shadow-lg hover:bg-soft-rose/30 transition-colors z-20"
            >
                Send a Kiss 💋
            </motion.button>

            <div className="absolute pointer-events-none">
                <AnimatePresence>
                    {hearts.map((h) => (
                        <motion.div
                            key={h.id}
                            initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                            animate={{
                                opacity: 0,
                                scale: Math.random() * 2 + 1,
                                x: h.x,
                                y: h.y,
                                rotate: Math.random() * 360
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="absolute text-deep-burgundy/60"
                        >
                            <span className="material-icons text-3xl">favorite</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default HeartBurst;
