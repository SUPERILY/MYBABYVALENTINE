import React from 'react';
import { Link } from 'react-router-dom';
import LoveNote from '../components/LoveNote';
import FloatingHearts from '../components/FloatingHearts';
import FlowerPop from '../components/FlowerPop';
import RosePetals from '../components/RosePetals';
import { loveNotesData } from '../data/mockData';

const LoveNotes: React.FC = () => {
    return (
        <div className="min-h-screen bg-warm-cream pb-24 relative overflow-hidden">
            {/* Cinematic Backgrounds */}
            <FloatingHearts />
            <FlowerPop />
            <RosePetals />

            <header className="pt-12 pb-16 px-6 max-w-7xl mx-auto relative z-10">
                <nav className="flex items-center justify-between mb-12">
                    <Link to="/" className="flex items-center text-deep-burgundy font-medium hover:opacity-80 transition-opacity bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                        <span className="material-icons mr-2">arrow_back</span>
                        Back to Home
                    </Link>
                </nav>

                <div className="text-center">
                    <h1 className="font-serif text-5xl md:text-6xl text-deep-burgundy font-bold mb-4 drop-shadow-sm">
                        Love Notes
                    </h1>
                    <div className="w-24 h-1 bg-deep-burgundy/20 mx-auto rounded-full"></div>
                    <p className="mt-6 text-gentle-gray max-w-lg mx-auto italic font-medium">
                        Personal whispers captured in time.
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loveNotesData.map((note, index) => (
                        <LoveNote
                            key={index}
                            text={note.text}
                            date={note.date}
                            category={note.category}
                            className="hover:scale-105 transition-transform"
                        />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default LoveNotes;
