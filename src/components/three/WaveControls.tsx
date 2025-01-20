import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { SineWave } from './SineWave';


const WaveControls: React.FC = () => {
  const [amplitude, setAmplitude] = useState(1);
  const [wavelength, setWavelength] = useState(2); // Wavelength slider
  const [dampingFactor, setDampingFactor] = useState(0.5);
  const [speed, setSpeed] = useState(1);
  const [isStopped, setIsStopped] = useState(false);

  return (
    // <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <SineWave
          amplitude={amplitude}
          wavelength={wavelength}
          dampingFactor={dampingFactor}
          speed={speed}
          isStopped={isStopped}
        />
      // <div style={{ padding: '10px', background: '#222', color: '#fff', textAlign: 'center' }}>
    //     <label>
    //       Amplitude: {amplitude.toFixed(1)}
    //       <input
    //         type="range"
    //         min="0.5"
    //         max="5"
    //         step="0.1"
    //         value={amplitude}
    //         onChange={(e) => setAmplitude(Number(e.target.value))}
    //         style={{ margin: '0 10px' }}
    //       />
    //     </label>
    //     <label>
    //       Wavelength: {wavelength.toFixed(1)}
    //       <input
    //         type="range"
    //         min="0.5"
    //         max="10"
    //         step="0.1"
    //         value={wavelength}
    //         onChange={(e) => setWavelength(Number(e.target.value))}
    //         style={{ margin: '0 10px' }}
    //       />
    //     </label>
    //     <label>
    //       Taper Strength: {dampingFactor.toFixed(2)}
    //       <input
    //         type="range"
    //         min="0"
    //         max="1"
    //         step="0.01"
    //         value={dampingFactor}
    //         onChange={(e) => setDampingFactor(Number(e.target.value))}
    //         style={{ margin: '0 10px' }}
    //       />
    //     </label>
    //     <label>
    //       Speed: {speed.toFixed(1)}
    //       <input
    //         type="range"
    //         min="0.1"
    //         max="5"
    //         step="0.1"
    //         value={speed}
    //         onChange={(e) => setSpeed(Number(e.target.value))}
    //         style={{ margin: '0 10px' }}
    //       />
    //     </label>
    //     <button
    //       onClick={() => setIsStopped((prev) => !prev)}
    //       style={{
    //         marginTop: '10px',
    //         padding: '10px 20px',
    //         border: 'none',
    //         backgroundColor: '#444',
    //         color: '#fff',
    //         cursor: 'pointer',
    //         borderRadius: '4px',
    //       }}
    //     >
    //       {isStopped ? 'Start Wave' : 'Stop Wave'}
    //     </button>
    //   </div>
    // </div>
  );
};

export default WaveControls;