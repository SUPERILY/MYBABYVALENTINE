import React from 'react';

interface TimelineEventProps {
    readonly title: string;
    readonly description: string;
    readonly date: string;
    readonly icon?: string;
    readonly image?: string;
    readonly isMilestone?: boolean;
    readonly className?: string;
}

export const TimelineEvent: React.FC<TimelineEventProps> = ({
    title,
    description,
    date,
    image,
    isMilestone = false,
    className = '',
}) => {
    return (
        <div className={`relative flex flex-col md:flex-row items-center justify-between w-full ${className}`}>
            {/* Date badge for mobile */}
            <div className="md:hidden mb-4 bg-soft-rose px-4 py-1 rounded-full text-deep-burgundy font-bold text-xs uppercase tracking-wider">
                {date}
            </div>

            <div className={`w-full md:w-[45%] ${isMilestone ? 'flex flex-col items-center' : ''}`}>
                <div className={`bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-deep-burgundy/5 hover:border-deep-burgundy/20 transition-all group ${isMilestone ? 'text-center' : ''}`}>
                    <span className="hidden md:block text-deep-burgundy font-bold text-sm tracking-wider uppercase mb-2">
                        {date}
                    </span>

                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-rich-charcoal mb-4">
                        {title}
                    </h2>

                    {image && (
                        <div className="rounded-xl overflow-hidden mb-6 aspect-video bg-warm-cream">
                            <img
                                src={image}
                                alt={title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    )}

                    <p className="leading-relaxed text-gentle-gray italic">
                        {description}
                    </p>
                </div>
            </div>

            {/* Central Node */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden md:flex items-center justify-center">
                <div className={`w-4 h-4 rounded-full ${isMilestone ? 'bg-gold-shimmer ring-8 ring-gold-shimmer/20' : 'bg-deep-burgundy ring-8 ring-deep-burgundy/10'}`}></div>
            </div>

            <div className="w-full md:w-[45%]"></div>
        </div>
    );
};

export default TimelineEvent;
