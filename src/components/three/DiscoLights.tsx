import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import { Color, Mesh } from 'three';

export const DiscoLights = () => {
    const innerLightsRef = useRef<Mesh[]>([]);
    const middleLightsRef = useRef<Mesh[]>([]);
    const outerLightsRef = useRef<Mesh[]>([]);

    useFrame(({ clock }) => {
        const time = clock.getElapsedTime();
        const speed = 1; // Speed of rotation
        const figureEightRadius = 10; // Size of the figure-eight motion

        // Figure-eight motion calculation
        const centerX = figureEightRadius * Math.sin(time * speed);
        const centerZ = figureEightRadius * Math.sin(time * speed) * Math.cos(time * speed);

        // Update positions for each circle
        const updateCircle = (lights: Mesh[], radius: number) => {
            lights.forEach((light, index) => {
                if (light) {
                    const angle = (index / lights.length) * Math.PI * 2 + time * speed;
                    light.position.x = 0;
                    light.position.z = centerX + radius * Math.cos(angle);
                    light.position.y =centerZ + radius * Math.sin(angle);
                }
            });
        };

        // Inner Circle
        updateCircle(innerLightsRef.current, 5); // Small radius
        // Middle Circle
        updateCircle(middleLightsRef.current, 10); // Medium radius
        // Outer Circle
        updateCircle(outerLightsRef.current, 15); // Large radius
    });

    return (
        <>
            {/* Inner Circle of Lights */}
            {Array.from({ length: 8 }).map((_, i) => (
                <Sphere
                    key={`inner-${i}`}
                    ref={(el) => (innerLightsRef.current[i] = el as Mesh)}
                    args={[1.5, 32, 32]} // Adjust size and segments
                >
                    <meshStandardMaterial
                        color={`hsl(${(i * 45) % 360}, 100%, 70%)`} // Different colors
                        emissive={`hsl(${(i * 45) % 360}, 100%, 50%)`} // Glow effect
                        emissiveIntensity={2}
                        opacity={0.5}
                        transparent
                    />
                </Sphere>
            ))}

            {/* Middle Circle of Lights */}
            {Array.from({ length: 12 }).map((_, i) => (
                <Sphere
                    key={`middle-${i}`}
                    ref={(el) => (middleLightsRef.current[i] = el as Mesh)}
                    args={[1.5, 32, 32]}
                >
                    <meshStandardMaterial
                        color={`hsl(${(i * 30) % 360}, 100%, 70%)`}
                        emissive={`hsl(${(i * 30) % 360}, 100%, 50%)`}
                        emissiveIntensity={2}
                        opacity={0.5}
                        transparent
                    />
                </Sphere>
            ))}

            {/* Outer Circle of Lights */}
            {Array.from({ length: 16 }).map((_, i) => (
                <Sphere
                    key={`outer-${i}`}
                    ref={(el) => (outerLightsRef.current[i] = el as Mesh)}
                    args={[1.5, 32, 32]}
                >
                    <meshStandardMaterial
                        color={`hsl(${(i * 22.5) % 360}, 100%, 70%)`}
                        emissive={`hsl(${(i * 22.5) % 360}, 100%, 50%)`}
                        emissiveIntensity={2}
                        opacity={0.5}
                        transparent
                    />
                </Sphere>
            ))}

            {/* Ambient light for base illumination */}
            <ambientLight intensity={0.2} />
        </>
    );
};
