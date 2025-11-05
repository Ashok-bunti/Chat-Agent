import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const valuetext=(value)=> {
  return `${value}°C`;
}

const DiscreteSlider=()=> {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        step={10}
        marks
        min={10}
        max={110}
      />
      <Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
    </Box>
  );
}
export default DiscreteSlider