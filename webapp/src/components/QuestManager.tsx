import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuestManagerProps {
    onComplete: () => void;
}

const QuestManager: React.FC<QuestManagerProps> = ({ onComplete }) => {
    const [currentLevel, setCurrentLevel] = useState(1);
    const totalLevels = 4;

    const nextLevel = () => {
        if (currentLevel < totalLevels) {
            setCurrentLevel(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-deep-burgundy/95 backdrop-blur-2xl">
            <div className="w-full max-w-2xl px-6">
                <div className="text-center mb-12">
                    <div className="flex justify-center gap-2 mb-4">
                        {[1, 2, 3, 4].map(l => (
                            <div
                                key={l}
                                className={`w-12 h-2 rounded-full transition-colors duration-500 ${l <= currentLevel ? 'bg-soft-rose' : 'bg-white/20'}`}
                            />
                        ))}
                    </div>
                    <h2 className="text-white/60 uppercase tracking-[0.3em] text-xs font-bold">Challenge {currentLevel} of 4</h2>
                </div>

                <AnimatePresence mode="wait">
                    {currentLevel === 1 && <Level1 key="l1" onNext={nextLevel} />}
                    {currentLevel === 2 && <Level2 key="l2" onNext={nextLevel} />}
                    {currentLevel === 3 && <Level3 key="l3" onNext={nextLevel} />}
                    {currentLevel === 4 && <Level4 key="l4" onNext={nextLevel} />}
                </AnimatePresence>
            </div>
        </div>
    );
};

// --- LEVEL 1: CATCH THE GOLDEN HEARTS ---
const Level1: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const [score, setScore] = useState(0);
    const target = 10;
    const [hearts, setHearts] = useState<{ id: number; x: number; type: 'gold' | 'dark' }[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setHearts(prev => [
                ...prev.slice(-15),
                { id: Date.now(), x: Math.random() * 90, type: Math.random() > 0.3 ? 'gold' : 'dark' }
            ]);
        }, 800);
        return () => clearInterval(interval);
    }, []);

    const handleClick = (type: 'gold' | 'dark', id: number) => {
        if (type === 'gold') {
            const newScore = score + 1;
            setScore(newScore);
            if (newScore >= target) onNext();
        } else {
            setScore(Math.max(0, score - 2));
        }
        setHearts(prev => prev.filter(h => h.id !== id));
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[3rem] border border-white/20 mb-12">
                <h3 className="font-serif text-3xl text-white mb-4 italic">Catch 10 Golden Hearts</h3>
                <p className="text-soft-rose mb-6">Avoid the dark ones, they take your points!</p>
                <div className="text-5xl font-bold text-soft-rose">{score} / {target}</div>
            </div>
            <div className="fixed inset-0 pointer-events-none">
                {hearts.map(h => (
                    <motion.button
                        key={h.id}
                        initial={{ y: -50, x: `${h.x}vw`, opacity: 0 }}
                        animate={{ y: '110vh', opacity: 1 }}
                        transition={{ duration: 4, ease: "linear" }}
                        onClick={() => handleClick(h.type, h.id)}
                        className={`absolute pointer-events-auto p-4 text-4xl ${h.type === 'gold' ? 'text-gold-shimmer animate-pulse' : 'text-black/40'}`}
                    >
                        <span className="material-icons text-5xl">favorite</span>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
};

// --- LEVEL 2: PHRASE BUILDER ---
const Level2: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const words = ["I", "Will", "Always", "Love", "You", "Karima"];
    const [selected, setSelected] = useState<string[]>([]);
    const [options, setOptions] = useState<string[]>([...words].sort(() => Math.random() - 0.5));

    const clickWord = (word: string) => {
        if (word === words[selected.length]) {
            const newSelected = [...selected, word];
            setSelected(newSelected);
            setOptions(prev => prev.filter(w => w !== word));
            if (newSelected.length === words.length) setTimeout(onNext, 1000);
        } else {
            // Shiver effect...
            setSelected([]);
            setOptions([...words].sort(() => Math.random() - 0.5));
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <h3 className="font-serif text-3xl text-white mb-8">Build the Secret Message</h3>
            <div className="flex flex-wrap justify-center gap-4 min-h-[100px] mb-12 bg-white/5 p-8 rounded-3xl border border-dashed border-white/20">
                {selected.map((w, i) => (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} key={i} className="text-3xl text-soft-rose font-serif italic">{w}</motion.span>
                ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
                {options.map((w, i) => (
                    <motion.button
                        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        key={i} onClick={() => clickWord(w)}
                        className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-2xl border border-white/10 font-medium"
                    >
                        {w}
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
};

// --- LEVEL 3: MEMORY MATCH ---
const Level3: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const icons = ['favorite', 'auto_awesome', 'celebration', 'diamond'];
    const [cards, setCards] = useState(() => [...icons, ...icons].sort(() => Math.random() - 0.5).map((icon, id) => ({ id, icon, flipped: false, solved: false })));
    const [flipped, setFlipped] = useState<number[]>([]);

    const handleFlip = (id: number) => {
        if (flipped.length === 2 || cards[id].flipped || cards[id].solved) return;
        const newCards = [...cards];
        newCards[id].flipped = true;
        setCards(newCards);
        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            if (cards[newFlipped[0]].icon === cards[newFlipped[1]].icon) {
                setTimeout(() => {
                    setCards(prev => prev.map(c => (c.id === newFlipped[0] || c.id === newFlipped[1] ? { ...c, solved: true } : c)));
                    setFlipped([]);
                    if (cards.every(c => c.solved || (c.id === newFlipped[0] || c.id === newFlipped[1]))) onNext();
                }, 600);
            } else {
                setTimeout(() => {
                    setCards(prev => prev.map(c => (c.id === newFlipped[0] || c.id === newFlipped[1] ? { ...c, flipped: false } : c)));
                    setFlipped([]);
                }, 1000);
            }
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <h3 className="font-serif text-3xl text-white mb-8 italic">Find the Matching Pairs</h3>
            <div className="grid grid-cols-4 gap-4 max-w-sm mx-auto">
                {cards.map((c) => (
                    <motion.button
                        key={c.id}
                        onClick={() => handleFlip(c.id)}
                        className={`h-24 rounded-2xl flex items-center justify-center text-4xl transition-all duration-500 ${c.flipped || c.solved ? 'bg-soft-rose text-deep-burgundy rotate-y-180' : 'bg-white/10 text-transparent'}`}
                    >
                        <span className="material-icons">{c.icon}</span>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
};

// --- LEVEL 4: THE CHASING HEART ---
const Level4: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const [pos, setPos] = useState({ x: 50, y: 50 });
    const [hits, setHits] = useState(0);
    const target = 5;

    const moveHeart = () => {
        setHits(prev => {
            const n = prev + 1;
            if (n >= target) onNext();
            return n;
        });
        setPos({ x: Math.random() * 80 + 10, y: Math.random() * 60 + 20 });
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center h-[400px] relative">
            <h3 className="font-serif text-3xl text-white mb-4">Click the Heart 5 Times</h3>
            <p className="text-soft-rose mb-8">It gets faster every time!</p>
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white font-bold text-xl">{hits} / {target}</div>

            <motion.button
                animate={{ x: `${pos.x}%`, y: `${pos.y}%` }}
                transition={{ type: "spring", stiffness: 100 + (hits * 50) }}
                onClick={moveHeart}
                className="absolute p-6 text-soft-rose drop-shadow-[0_0_20px_rgba(232,180,184,0.8)]"
            >
                <span className="material-icons text-7xl animate-pulse">favorite</span>
            </motion.button>
        </motion.div>
    );
};

export default QuestManager;
