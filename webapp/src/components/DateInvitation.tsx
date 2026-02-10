import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const DateInvitation: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAccepted, setIsAccepted] = useState(false);

    const handleAccept = () => {
        setIsAccepted(true);

        // 1. Fire major confetti
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min: number, max: number) {
            return Math.random() * (max - min) + min;
        }

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        // 2. Fire heart confetti
        const heartDefaults = {
            spread: 360,
            ticks: 100,
            gravity: 0.5,
            decay: 0.94,
            startVelocity: 30,
            shapes: ['circle' as confetti.Shape], // We can't easily do heart shapes with standard canvas-confetti without complex bits, so we use colored circles for now or custom shapes if we wanted to get fancy
            colors: ['#8B1538', '#E8B4B8', '#FFE5E9']
        };

        confetti({
            ...heartDefaults,
            particleCount: 50,
            scalar: 1.2,
        });
    };

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] flex flex-col items-center">
            <AnimatePresence>
                {isOpen && !isAccepted && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-6 bg-white/95 backdrop-blur-xl p-8 rounded-[3rem] shadow-[0_20px_100px_rgba(139,21,56,0.2)] border-4 border-soft-rose text-center max-w-sm"
                    >
                        <div className="w-16 h-16 bg-soft-rose/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="material-icons text-deep-burgundy">favorite</span>
                        </div>
                        <h3 className="font-serif text-3xl text-deep-burgundy mb-2">My Dearest Karima,</h3>
                        <p className="text-rich-charcoal mb-8 italic text-lg leading-relaxed">
                            You've proven your love through the trials... Now, will you be my Valentine and join me for a special night out?
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={handleAccept}
                                className="bg-deep-burgundy text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg shadow-deep-burgundy/30"
                            >
                                Yes, Forever! ❤️
                            </button>
                            <button
                                className="bg-warm-cream text-rich-charcoal px-8 py-3 rounded-2xl font-bold hover:opacity-50 transition-opacity"
                                onMouseEnter={(e) => {
                                    const btn = e.currentTarget;
                                    btn.style.position = 'absolute';
                                    btn.style.left = `${Math.random() * 80}%`;
                                    btn.style.top = `${Math.random() * 80}%`;
                                }}
                            >
                                No
                            </button>
                        </div>
                    </motion.div>
                )}

                {isAccepted && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="mb-10 bg-gradient-to-br from-deep-burgundy to-soft-rose p-1 w-[90vw] max-w-lg rounded-[3rem] shadow-[0_0_80px_rgba(139,21,56,0.4)]"
                    >
                        <div className="bg-white rounded-[2.8rem] p-12 text-center">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                                className="text-7xl mb-6"
                            >
                                🥰
                            </motion.div>
                            <h2 className="font-serif text-4xl text-deep-burgundy mb-4 italic">It's a Date!</h2>
                            <p className="text-xl text-rich-charcoal/80 mb-8 font-light italic">
                                "My heart is and always will be yours."
                            </p>
                            <div className="bg-soft-rose/10 p-6 rounded-3xl border border-soft-rose/30">
                                <p className="text-deep-burgundy font-bold tracking-widest uppercase text-sm mb-2">Our Appointment</p>
                                <p className="text-2xl font-serif text-rich-charcoal">February 14th @ 8:00 PM</p>
                            </div>
                            <button
                                onClick={() => setIsAccepted(false)}
                                className="mt-8 text-gentle-gray hover:text-deep-burgundy transition-colors text-sm uppercase tracking-widest font-bold"
                            >
                                Close Invitation
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isAccepted && (
                <motion.button
                    animate={{
                        y: [0, -15, 0],
                        boxShadow: [
                            "0 10px 30px rgba(139,21,56,0.2)",
                            "0 20px 50px rgba(139,21,56,0.4)",
                            "0 10px 30px rgba(139,21,56,0.2)"
                        ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-gradient-to-r from-deep-burgundy to-soft-rose text-white px-10 py-5 rounded-full shadow-2xl flex items-center gap-4 font-bold text-xl border-2 border-white/50"
                >
                    <span className="material-icons text-2xl">mail</span>
                    <span>{isOpen ? 'Close Secret' : 'Open My Heart'}</span>
                </motion.button>
            )}
        </div>
    );
};

export default DateInvitation;
