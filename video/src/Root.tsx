import { Composition } from 'remotion';
import { Walkthrough } from './Walkthrough';

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="Walkthrough"
                component={Walkthrough}
                durationInFrames={390} // 120 + 120 + 150
                fps={30}
                width={1920}
                height={1080}
            />
        </>
    );
};
