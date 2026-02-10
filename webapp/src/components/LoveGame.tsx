import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoveGameProps {
    onUnlock: () => void;
}

const LoveGame: React.FC<LoveGameProps> = ({ onUnlock }) => {
    const [heartsCaught, setHeartsCaught] = useState(0);
    const totalNeeded = 5;
    const [activeHearts, setActiveHearts] = useState<{ id: number; x: number; delay: number }[]>([]);

    useEffect(() => {
        // Generate some "Golden Hearts"
        const newHearts = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 80 + 10, // 10% to 90%
            delay: i * 2,
        }));
        setActiveHearts(newHearts);
    }, []);

    const catchHeart = (id: number) => {
        setHeartsCaught((prev) => {
            const newCount = prev + 1;
            if (newCount === totalNeeded) {
                setTimeout(onUnlock, 1000);
            }
            return newCount;
        });
        setActiveHearts((prev) => prev.filter((h) => h.id !== id));
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-deep-burgundy/90 backdrop-blur-xl">
            <div className="text-center relative max-w-md px-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-white p-8 rounded-[3rem] shadow-2xl border-4 border-soft-rose mb-8"
                >
                    <h2 className="font-serif text-3xl text-deep-burgundy mb-4">A Game for My Love</h2>
                    <p className="text-gentle-gray mb-6 italic">
                        Karima, catch <span className="text-deep-burgundy font-bold">{totalNeeded}</span> golden hearts falling from the sky to unlock your Valentine surprise!
                    </p>

                    <div className="flex justify-center items-center gap-4 text-2xl font-bold text-deep-burgundy">
                        <span className="material-icons text-gold-shimmer">favorite</span>
                        <span>{heartsCaught} / {totalNeeded}</span>
                    </div>
                </motion.div>

                {/* The Falling Golden Hearts */}
                <div className="absolute inset-0 pointer-events-none w-[100vw] h-[100vh]" style={{ left: '-50%', top: '-50%' }}>
                    {activeHearts.map((h) => (
                        <motion.button
                            key={h.id}
                            initial={{ y: '-10vh', x: `${h.x}vw`, opacity: 0 }}
                            animate={{ y: '110vh', opacity: 1 }}
                            transition={{ duration: 6, delay: h.delay, ease: "linear" }}
                            onClick={() => catchHeart(h.id)}
                            className="absolute pointer-events-auto text-gold-shimmer hover:scale-150 transition-transform active:scale-95"
                            style={{ left: 0, top: 0 }}
                        >
                            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full border border-gold-shimmer/50 shadow-lg">
                                <span className="material-icons text-4xl">favorite</span>
                            </div>
                        </motion.button>
                    ))}
                </div>

                {heartsCaught >= totalNeeded && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-white text-2xl font-serif italic mt-8"
                    >
                        "You caught them all! Opening your heart..." ✨
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default LoveGame;
