// /components/ui/SalaryRangeSlider.tsx

"use client";

import 'rc-slider/assets/index.css';
import Slider from 'rc-slider';

interface SalaryRangeSliderProps {
  value: number[];
  onChange: (value: number[]) => void;
  min: number;
  max: number;
}

export function SalaryRangeSlider({ value, onChange, min, max }: SalaryRangeSliderProps) {
  const handleChange = (val: number | number[]) => {
    if (Array.isArray(val)) {
      onChange(val);
    }
  };

  return (
    <div className="w-64 px-2">
      <Slider
        range
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        step={10000}
        allowCross={false}
        handleStyle={[{ backgroundColor: 'red', borderColor: 'red' }, { backgroundColor: 'red', borderColor: 'red' }]}
        trackStyle={[{ backgroundColor: '#ef4444' }]}
      />
      <div className="flex justify-between text-xs mt-2">
        <span>₹{Math.round(value[0] / 1000)}k</span>
        <span>₹{Math.round(value[1] / 1000)}k</span>
      </div>
    </div>
  );
}