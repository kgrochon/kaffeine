import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry';
import { WaveProps } from './types';
import { OrbitControls, TrackballControls } from '@react-three/drei';


export const SineWave: React.FC<WaveProps> = ({ amplitude, wavelength, dampingFactor, speed, isStopped }) => {
  const lineRef = useRef<Line2>(null!);

  useFrame(({ clock }) => {
    if (isStopped) return;

    const time = clock.getElapsedTime() * speed;
    if (lineRef.current) {
      const positions = [];
      const segments = 500; // More segments for smoother wave
      const rangeY = 10; // Full height of the wave
      const centerY = 0; // Center of the wave in Y-axis

      for (let i = 0; i <= segments; i++) {
        const y = (i / segments) * rangeY - rangeY / 2; // Normalize Y range to [-rangeY/2, rangeY/2]
        const distanceFromCenter = Math.abs(y - centerY);
        const damping = Math.exp(-dampingFactor * distanceFromCenter);

        const frequency = 1 / wavelength; // Frequency is the inverse of wavelength
        const x =
          Math.sin(y * frequency * 2 * Math.PI + time * damping) *
          amplitude *
          damping;

        positions.push(x, y, 0);
      }

      lineRef.current.geometry.setPositions(positions);
    }
  });

  return (
    <primitive
      object={new Line2(new LineGeometry(), new LineMaterial({ color: 'red', linewidth: 6 }))}
      ref={lineRef}
    />
  );
};