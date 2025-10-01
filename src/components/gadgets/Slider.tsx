import React, { useState } from 'react';

interface SliderComponentProps {
  onChange?: (value: number) => void; // Optional callback for slider value
}

const Slider: React.FC<SliderComponentProps> = ({ onChange }) => {
  const [sliderValue, setSliderValue] = useState(30); // Default slider value

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    setSliderValue(value);
    if (onChange) {
      onChange(value);
    }
  };

  // const handlePointerUp = () => {
  //   console.log(sliderValue)
  //   setSliderValue(Math.round(sliderValue / 15) * 15)
  // }

  return (
    <>
      <div className="slider-container">
      <div className="ticks">
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
        <div className="tick" />
      </div>
      {/* Slider */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderValue}
        onChange={handleSliderChange}
        // onPointerUp={handlePointerUp}
        className="slider"
      />
    </div>
      
      </>

  );
};

export default Slider;
