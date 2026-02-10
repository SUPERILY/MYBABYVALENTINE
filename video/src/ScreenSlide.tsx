import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, Img } from 'remotion';
import React from 'react';

interface ScreenSlideProps {
    imageSrc: string;
    title: string;
    description?: string;
}

export const ScreenSlide: React.FC<ScreenSlideProps> = ({
    imageSrc,
    title,
    description,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Zoom in animation
    const zoom = spring({
        frame,
        fps,
        from: 0.95,
        to: 1.05,
        config: {
            damping: 15,
            stiffness: 60,
        },
    });

    // Fade in animation
    const opacity = spring({
        frame,
        fps,
        from: 0,
        to: 1,
        config: {
            damping: 10,
        },
    });

    // Text overlay fade in (delayed)
    const textOpacity = spring({
        frame: frame - 20,
        fps,
        from: 0,
        to: 1,
        config: {
            damping: 10,
        },
    });

    return (
        <AbsoluteFill
            style={{
                backgroundColor: '#FAF5F0',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {/* Screen Image */}
            <div
                style={{
                    transform: `scale(${zoom})`,
                    opacity,
                    width: '80%',
                    position: 'relative',
                }}
            >
                <Img
                    src={imageSrc}
                    style={{
                        width: '100%',
                        height: 'auto',
                        borderRadius: '24px',
                        boxShadow: '0 30px 100px rgba(139, 21, 56, 0.2)',
                    }}
                />
            </div>

            {/* Text Overlay */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '8%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    textAlign: 'center',
                    opacity: textOpacity,
                    width: '85%',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    padding: '24px 40px',
                    borderRadius: '32px',
                    border: '1px solid rgba(232, 180, 184, 0.5)',
                }}
            >
                <h1
                    style={{
                        fontSize: '42px',
                        fontWeight: 'bold',
                        color: '#8B1538',
                        margin: '0 0 8px 0',
                        fontFamily: 'serif',
                    }}
                >
                    {title}
                </h1>
                {description && (
                    <p
                        style={{
                            fontSize: '22px',
                            color: '#6B7280',
                            margin: 0,
                            fontFamily: 'sans-serif',
                            fontStyle: 'italic',
                        }}
                    >
                        {description}
                    </p>
                )}
            </div>
        </AbsoluteFill>
    );
};
