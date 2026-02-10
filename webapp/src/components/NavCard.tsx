import React from 'react';
import { Link } from 'react-router-dom';

interface NavCardProps {
    readonly title: string;
    readonly description: string;
    readonly icon: string;
    readonly link: string;
    readonly buttonText: string;
    readonly className?: string;
}

export const NavCard: React.FC<NavCardProps> = ({
    title,
    description,
    icon,
    link,
    buttonText,
    className = '',
}) => {
    return (
        <div className={`bg-white/80 backdrop-blur-md p-10 rounded-3xl border-2 border-soft-rose/20 shadow-xl hover:shadow-2xl transition-all group flex flex-col items-center text-center ${className}`}>
            <div className="w-20 h-20 bg-soft-rose/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                <span className="material-icons text-deep-burgundy text-4xl">{icon}</span>
            </div>

            <h3 className="text-2xl font-bold text-rich-charcoal mb-4 font-serif">{title}</h3>

            <p className="text-gentle-gray mb-8 flex-grow leading-relaxed italic">
                {description}
            </p>

            <Link
                to={link}
                className="bg-deep-burgundy hover:bg-deep-burgundy/90 text-white px-8 py-3 rounded-2xl font-bold transition-all w-full text-center shadow-lg hover:shadow-deep-burgundy/20 active:scale-95"
            >
                {buttonText}
            </Link>
        </div>
    );
};

export default NavCard;
