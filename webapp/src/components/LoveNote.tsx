import React from 'react';

interface LoveNoteProps {
    readonly text: string;
    readonly date: string;
    readonly category?: string;
    readonly className?: string;
}

export const LoveNote: React.FC<LoveNoteProps> = ({
    text,
    date,
    category = 'Romantic',
    className = '',
}) => {
    return (
        <div className={`bg-white p-8 rounded-2xl shadow-sm border-l-4 border-soft-rose flex flex-col justify-between hover:shadow-md transition-shadow min-h-[280px] ${className}`}>
            <div className="italic text-lg text-rich-charcoal leading-relaxed font-serif">
                "{text}"
            </div>

            <div className="mt-8 pt-4 border-t border-warm-cream flex justify-between items-center">
                <span className="text-xs uppercase tracking-widest text-gentle-gray font-semibold">
                    {category}
                </span>
                <span className="text-xs text-gentle-gray">
                    {date}
                </span>
            </div>
        </div>
    );
};

export default LoveNote;
