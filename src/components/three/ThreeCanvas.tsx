import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import WaveControls from './WaveControls';
import { DiscoLights } from './DiscoLights';
import { Color } from 'three';

const ThreeCanvas = () => {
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
            ref={canvasContainerRef} className={"three-canvas"}>
            <Canvas
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    zIndex: -1, // Ensure it stays in the background
                    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
                }}
                camera={{ position: [0, 10, 30], fov: 50 }}
                gl={{
                    alpha: true, // Allow transparency in the canvas
                }}
                onCreated={({ scene }) => {
                    scene.background = new Color(0x000000); // Black background
                }}
            >
                <DiscoLights />
                {/* <WaveControls /> */}
                </Canvas>
        </div>
    );
};

export default ThreeCanvas;
