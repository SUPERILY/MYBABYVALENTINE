import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts: React.FC = () => {
    const hearts = Array.from({ length: 25 });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-[1]">
            {hearts.map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        opacity: 0,
                        y: '110vh',
                        x: `${Math.random() * 100}vw`,
                        scale: Math.random() * 0.5 + 0.5,
                        rotate: Math.random() * 360
                    }}
                    animate={{
                        opacity: [0, 1, 1, 0],
                        y: '-10vh',
                        x: `${(Math.random() * 100) + (Math.random() * 20 - 10)}vw`,
                        rotate: Math.random() * 720
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        delay: Math.random() * 20,
                        ease: "linear"
                    }}
                    className="absolute text-soft-rose/40"
                >
                    <span className="material-icons text-3xl">favorite</span>
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingHearts;
