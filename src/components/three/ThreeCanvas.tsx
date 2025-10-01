import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import WaveControls from './WaveControls';
import { DiscoLights } from './DiscoLights';
import { Color } from 'three';
import { Rain } from './RainDrops';

const ThreeCanvas = ({mode} : {mode: number}) => {
    const canvasContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleResize = () => {
            if (canvasContainerRef.current) {
                const container = canvasContainerRef.current;
                container.style.width = `${window.innerWidth}px`;
                container.style.height = `${window.innerHeight}px`;
            }
        };

        // Set initial size and add resize listener
        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div
            ref={canvasContainerRef} className={"three-div"}>
            <Canvas
                className={"three-canvas"}
                camera={{ position: [0, 0, 20], fov: 50 }}
                gl={{
                    alpha: true, // Allow transparency in the canvas
                }}
                // onCreated={({ scene }) => {
                //     scene.background = new Color(0x000000); // Black background
                // }}
            >
                { mode === 1 ? 
                <>
                    <DiscoLights sphereRadius={1} zValue={10} speed={.1} />
                    <DiscoLights sphereRadius={1} zValue={0} speed={.5} />
                </> :
                mode === 2 ?
                <>
                    <Rain numRaindrops={50} />
                </> :
                null}

                <WaveControls />
                </Canvas>
        </div>
    );
};

export default ThreeCanvas;
