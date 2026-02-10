import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
    readonly title: string;
    readonly subtitle: string;
    readonly date: string;
    readonly className?: string;
}

export const Hero: React.FC<HeroProps> = ({
    title,
    subtitle,
    date,
    className = '',
}) => {
    return (
        <section className={`relative overflow-hidden min-h-[70vh] flex items-center justify-center pt-20 pb-32 bg-gradient-to-br from-soft-rose to-blush-pink ${className}`}>
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 left-10 text-deep-burgundy/10"
                >
                    <span className="material-icons text-9xl">favorite</span>
                </motion.div>
                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-10 right-10 text-deep-burgundy/10"
                >
                    <span className="material-icons text-9xl">favorite</span>
                </motion.div>
            </div>

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8 inline-block px-4 py-2 bg-deep-burgundy/10 text-deep-burgundy rounded-full text-sm font-semibold tracking-widest uppercase"
                >
                    {date}
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-serif font-bold text-deep-burgundy mb-6 leading-tight drop-shadow-sm"
                >
                    {title.split(' ').map((word, i) => (
                        <React.Fragment key={i}>
                            {word} {i === 2 ? <br /> : ''}
                        </React.Fragment>
                    ))}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-xl md:text-2xl text-rich-charcoal/80 max-w-2xl mx-auto font-light leading-relaxed"
                >
                    {subtitle}
                </motion.p>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="mt-12"
                >
                    <span className="material-icons text-deep-burgundy text-4xl">expand_more</span>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
