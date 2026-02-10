import React, { useState } from 'react';
import Hero from '../components/Hero';
import NavCard from '../components/NavCard';
import FloatingHearts from '../components/FloatingHearts';
import FlowerPop from '../components/FlowerPop';
import RosePetals from '../components/RosePetals';
import HeartBurst from '../components/HeartBurst';
import DateInvitation from '../components/DateInvitation';
import QuestManager from '../components/QuestManager';
import { landingPageData } from '../data/mockData';
import { AnimatePresence, motion } from 'framer-motion';

const Home: React.FC = () => {
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [showQuest, setShowQuest] = useState(true);

    const handleQuestComplete = () => {
        setShowQuest(false);
        setIsUnlocked(true);
    };

    return (
        <div className="min-h-screen relative bg-warm-cream overflow-x-hidden">
            {/* The Multi-Level Romantic Quest */}
            <AnimatePresence>
                {showQuest && (
                    <QuestManager onComplete={handleQuestComplete} />
                )}
            </AnimatePresence>

            {/* Cinematic Romantic Layers */}
            <FloatingHearts />
            <FlowerPop />
            <RosePetals />

            <Hero
                title={landingPageData.hero.title}
                subtitle={landingPageData.hero.subtitle}
                date={landingPageData.hero.date}
                className="z-10"
            />

            {/* Interactive Romantic Action */}
            <div className="flex justify-center -mt-10 mb-16 relative z-30">
                <HeartBurst />
            </div>

            <section className="container mx-auto px-6 mb-24 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {landingPageData.navigationCards.map((card, index) => (
                        <NavCard
                            key={index}
                            title={card.title}
                            description={card.description}
                            icon={card.icon}
                            link={card.link}
                            buttonText={card.buttonText}
                        />
                    ))}
                </div>
            </section>

            <section className="container mx-auto px-6 mb-32 relative z-10">
                <div className="bg-white/40 backdrop-blur-xl rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden border-2 border-white/50 shadow-2xl">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-soft-rose/5 select-none">
                        <span className="material-icons text-[500px]">favorite</span>
                    </div>

                    <span className="material-icons text-deep-burgundy/40 text-7xl mb-10">format_quote</span>
                    <blockquote className="text-3xl md:text-5xl font-serif font-light italic text-rich-charcoal leading-relaxed max-w-5xl mx-auto relative z-10 drop-shadow-sm">
                        "{landingPageData.quote.text}"
                    </blockquote>
                    <div className="w-20 h-1 bg-deep-burgundy/20 mx-auto my-10 rounded-full"></div>
                    <cite className="block text-deep-burgundy font-serif text-2xl relative z-10">
                        — {landingPageData.quote.author}
                    </cite>
                </div>
            </section>

            <footer className="bg-white/30 backdrop-blur-lg py-20 border-t border-white/20 text-center relative z-10">
                <div className="flex justify-center gap-8 mb-8 text-soft-rose/60">
                    <span className="material-icons text-4xl animate-pulse">favorite</span>
                    <span className="material-icons text-5xl animate-bounce" style={{ animationDelay: '0.2s' }}>favorite</span>
                    <span className="material-icons text-4xl animate-pulse" style={{ animationDelay: '0.4s' }}>favorite</span>
                </div>
                <p className="text-rich-charcoal/60 font-medium text-lg tracking-wide">
                    Made with <span className="text-deep-burgundy mx-1 animate-pulse">❤️</span> for Karima
                </p>
                <p className="text-gentle-gray/40 text-sm mt-4 uppercase tracking-[0.5em]">Valentine's Day 2026</p>
            </footer>

            {/* The Invitation - Only visible if the quest is completed! */}
            <AnimatePresence>
                {isUnlocked && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.5 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 100, damping: 10 }}
                    >
                        <DateInvitation />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Home;
