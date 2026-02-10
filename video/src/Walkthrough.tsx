import { Sequence } from 'remotion';
import { ScreenSlide } from './ScreenSlide';
import React from 'react';

const screens = [
    {
        title: "For My Beloved Karima",
        description: "A digital heartbeat, crafted just for you.",
        image: "/assets/screens/index.png",
        duration: 120, // 4 seconds at 30fps
    },
    {
        title: "Whispers of My Heart",
        description: "Every word is a note in our beautiful melody.",
        image: "/assets/screens/love-notes.png",
        duration: 120,
    },
    {
        title: "Our Story, Frame by Frame",
        description: "Looking back at the path that led me to you.",
        image: "/assets/screens/timeline.png",
        duration: 150, // 5 seconds
    }
];

export const Walkthrough: React.FC = () => {
    let currentFrame = 0;

    return (
        <>
            {screens.map((screen, index) => {
                const sequence = (
                    <Sequence from={currentFrame} durationInFrames={screen.duration} key={index}>
                        <ScreenSlide
                            imageSrc={screen.image}
                            title={screen.title}
                            description={screen.description}
                        />
                    </Sequence>
                );
                currentFrame += screen.duration;
                return sequence;
            })}
        </>
    );
};
