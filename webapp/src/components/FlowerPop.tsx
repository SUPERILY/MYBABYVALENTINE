import React from 'react';
import { motion } from 'framer-motion';

const FlowerPop: React.FC = () => {
    const icons = ['local_florist', 'filter_vintage', 'spa', 'yard'];
    const colors = ['text-soft-rose', 'text-blush-pink', 'text-deep-burgundy/20'];

    const flowers = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        x: `${Math.random() * 100}vw`,
        y: `${Math.random() * 100}vh`,
        delay: Math.random() * 10,
        size: Math.random() * 30 + 30,
        rotate: Math.random() * 360,
        icon: icons[i % icons.length],
        color: colors[i % colors.length]
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-[1]">
            {flowers.map((f) => (
                <motion.div
                    key={f.id}
                    initial={{ opacity: 0, scale: 0, rotate: f.rotate }}
                    animate={{
                        opacity: [0, 0.7, 0.7, 0],
                        scale: [0, 1.2, 1, 0.5],
                        y: [0, -30, -60],
                        rotate: f.rotate + 45
                    }}
                    transition={{
                        duration: 6,
                        delay: f.delay,
                        repeat: Infinity,
                        repeatDelay: Math.random() * 5,
                        ease: "easeInOut"
                    }}
                    style={{
                        left: f.x,
                        top: f.y,
                        fontSize: f.size,
                    }}
                    className={`absolute ${f.color}`}
                >
                    <span className="material-icons" style={{ fontSize: 'inherit' }}>{f.icon}</span>
                </motion.div>
            ))}
        </div>
    );
};

export default FlowerPop;
