import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder } from '@react-three/drei';
import { Mesh } from 'three';

interface RainProps {
    numRaindrops: number; // Number of raindrops in the scene
}

export const Rain: React.FC<RainProps> = ({ numRaindrops }) => {
    const rainRef = useRef<Mesh[]>([]);
    
    // Store random values for raindrops like speed, position, and size
    const [raindrops, setRaindrops] = useState<{ x: number; y: number; speed: number; size: number }[]>([]);

    useEffect(() => {
        // Generate random properties for each raindrop
        const randomRaindrops = Array.from({ length: numRaindrops }).map(() => ({
            x: Math.random() * 100 - 50, // Random X position (-50 to 50)
            y: Math.random() * 50 + 50, // Random Y position (above the screen)
            speed: Math.random() * 0.5 + 0.5, // Random speed (0.5 to 1)
            size: Math.random() * 0.1 + 0.05, // Random size (0.05 to 0.15)
        }));
        setRaindrops(randomRaindrops);
    }, [numRaindrops]);

    useFrame(() => {
        // Move the raindrops downward
        rainRef.current.forEach((raindrop, index) => {
            if (raindrop) {
                raindrop.position.y -= raindrops[index].speed; // Move downwards
                
                // Reset the raindrop once it falls below a certain point
                if (raindrop.position.y < -50) {
                    raindrop.position.y = Math.random() * 50 + 50; // Respawn at a random Y position
                    raindrop.position.x = Math.random() * 100 - 50; // Random X position
                }
            }
        });
    });

    return (
        <>
            {/* Raindrops */}
            {raindrops.map((_, index) => (
                <Cylinder
                    key={index}
                    ref={(el) => (rainRef.current[index] = el as Mesh)}
                    args={[0.02, 0.02, 2, 8]} // Small cylinder with random size and length
                    position={[raindrops[index].x, raindrops[index].y, 0]}
                >
                    <meshStandardMaterial color="blue" opacity={0.5} transparent />
                </Cylinder>
            ))}
        </>
    );
};
