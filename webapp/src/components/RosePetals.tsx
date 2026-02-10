import React from 'react';
import { motion } from 'framer-motion';

const RosePetals: React.FC = () => {
    const petals = Array.from({ length: 15 });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-[2]">
            {petals.map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        opacity: 0,
                        y: '-10vh',
                        x: `${Math.random() * 100}vw`,
                        scale: Math.random() * 0.3 + 0.4,
                        rotate: Math.random() * 360
                    }}
                    animate={{
                        opacity: [0, 0.8, 0.8, 0],
                        y: '110vh',
                        x: `${(Math.random() * 100) + (Math.random() * 30 - 15)}vw`,
                        rotate: Math.random() * 1080
                    }}
                    transition={{
                        duration: Math.random() * 15 + 15,
                        repeat: Infinity,
                        delay: Math.random() * 20,
                        ease: [0.45, 0.05, 0.55, 0.95]
                    }}
                    className="absolute text-deep-burgundy/10"
                >
                    {/* Simple Rose Petal Shape */}
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
                        <path d="M20 0C25 10 40 15 40 25C40 33 33 40 25 40C15 40 0 30 0 15C0 5 10 0 20 0Z" />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

export default RosePetals;
