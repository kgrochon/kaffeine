import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import { Color, Mesh } from 'three';

const colors = ["#C79238", "#517CEA", "#DD49E7", "#B53729","#E3BA4E"]
export const DiscoLights = ({zValue=0, sphereRadius=.5, speed=1} :{
    zValue?: number, 
    sphereRadius?: number, 
    speed?: number
}) => {
    const innerLightsRef = useRef<Mesh[]>([]);
    const middleLightsRef = useRef<Mesh[]>([]);
    const outerLightsRef = useRef<Mesh[]>([]);
    const centerLightRef = useRef<Mesh | null>(null); // Reference for the inner-most circle

    // Store initial random opacities for each light
    const [opacities, setOpacities] = useState<number[]>([]);

    useEffect(() => {
        // Generate random opacities for each light (values between 0.1 and 1)
        setOpacities(Array.from({ length: 8 }, () => Math.random() * 0.9 + 0.1)); // Inner circle
        setOpacities((prev) => [
            ...prev,
            ...Array.from({ length: 12 }, () => Math.random() * 0.9 + 0.1), // Middle circle
        ]);
        setOpacities((prev) => [
            ...prev,
            ...Array.from({ length: 16 }, () => Math.random() * 0.9 + 0.1), // Outer circle
        ]);
    }, []);

    useFrame(({ clock }) => {
        const time = clock.getElapsedTime();
        const motionRadius = 10; // Size of the horizontal motion

        // Calculate the position along the X-axis (moving left to right)
        const centerX = motionRadius * Math.sin(time * speed); // Horizontal motion (X-axis)
        const centerZ = motionRadius * Math.sin(time * speed) * Math.cos(time * speed); // Depth effect

        // Apply the movement to the circles
        const updateCircle = (lights: Mesh[], radius: number, opacityStartIndex: number) => {
            lights.forEach((light, index) => {
                if (light) {
                    const angle = (index / lights.length) * Math.PI * 2 + time * speed;
                    light.position.x = centerX + radius * Math.cos(angle); // Horizontal X-axis movement
                    light.position.y = centerZ + radius * Math.sin(angle); // Depth for 3D effect
                    light.position.z = zValue; // Keep lights on the same plane

                    // Set opacity based on a sine wave for smooth fade in/out
                    const opacity = Math.sin(time * 2 + opacityStartIndex + index) * 0.5 + 0.5; // Oscillate between 0.0 and 1.0
                    //@ts-ignore
                    light.material.opacity = opacity * opacities[opacityStartIndex + index]; // Apply the random opacity factor
                }
            });
        };

        // Apply the update for each circle with unique opacity index
        updateCircle(innerLightsRef.current, 5, 0); // Inner circle radius, starting opacity index
        updateCircle(middleLightsRef.current, 10, 8); // Middle circle radius, starting opacity index
        updateCircle(outerLightsRef.current, 15, 20); // Outer circle radius, starting opacity index

        // Move the center light (the innermost circle) independently, if desired
        if (centerLightRef.current) {
            centerLightRef.current.position.x = centerX; // Follow the same motion as the other circles
            centerLightRef.current.position.y = centerZ; // Same depth effect
            centerLightRef.current.position.z = zValue; // Stay on the same plane
            // Apply fading to the center light as well
            const centerOpacity = Math.sin(time * 2) * 0.5 + 0.5;
            if (centerLightRef.current) {
                //@ts-ignore
                centerLightRef.current.material.opacity = centerOpacity * 0.5 + 0.5; // Apply fade effect
            }
        }
    });

    return (
        <>
            {/* Center Light (Single Circle) inside the inner circle */}
            <Sphere
                ref={centerLightRef}
                args={[1.5, 32, 32]} // Adjust size and segments for the single circle
            >
                <meshStandardMaterial
                    color={colors[Math.floor(Math.random() * colors.length)]}
                    emissive="hsl(0, 100%, 50%)" // Glow effect
                    emissiveIntensity={2}
                    opacity={0.5}
                    transparent
                />
            </Sphere>

            {/* Inner Circle of Lights */}
            {Array.from({ length: 8 }).map((_, i) => (
                <Sphere
                    key={`inner-${i}`}
                    ref={(el) => (innerLightsRef.current[i] = el as Mesh)}
                    args={[1.5, 32, 32]} // Adjust size and segments
                >
                    <meshStandardMaterial
                        color={colors[Math.floor(Math.random() * colors.length)]}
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
                        color={colors[Math.floor(Math.random() * colors.length)]}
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
                        color={colors[Math.floor(Math.random() * colors.length)]}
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
