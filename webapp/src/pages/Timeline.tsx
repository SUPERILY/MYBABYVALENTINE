import React from 'react';
import { Link } from 'react-router-dom';
import TimelineEvent from '../components/TimelineEvent';
import FloatingHearts from '../components/FloatingHearts';
import FlowerPop from '../components/FlowerPop';
import RosePetals from '../components/RosePetals';
import { timelineData } from '../data/mockData';

const Timeline: React.FC = () => {
    return (
        <div className="min-h-screen bg-warm-cream pb-32 relative overflow-hidden">
            {/* Cinematic Backgrounds */}
            <FloatingHearts />
            <FlowerPop />
            <RosePetals />

            <header className="sticky top-0 z-50 bg-warm-cream/80 backdrop-blur-md border-b border-deep-burgundy/10 relative">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="text-deep-burgundy hover:opacity-80 transition-opacity">
                            <span className="material-icons">arrow_back</span>
                        </Link>
                        <div className="flex flex-col">
                            <h1 className="text-2xl md:text-3xl font-serif font-bold text-deep-burgundy italic leading-none">
                                Our Journey
                            </h1>
                            <p className="text-[10px] md:text-xs tracking-widest uppercase text-gentle-gray mt-1">
                                Every mile has a memory.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-16 relative z-10">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-soft-rose/30 hidden md:block"></div>

                <div className="space-y-12 md:space-y-24 relative">
                    {timelineData.map((event, index) => (
                        <TimelineEvent
                            key={index}
                            title={event.title}
                            description={event.description}
                            date={event.date}
                            image={event.image}
                            isMilestone={event.isMilestone}
                            className={index % 2 === 0 ? '' : 'md:flex-row-reverse'}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Timeline;
