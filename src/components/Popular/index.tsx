import React from 'react';
import Slider from '../Slider';

const Popular = () => {
  return (
    <div className="m-4">
      <div className="font-bold text-xl">Popular right now</div>
      <Slider type="popular" />
    </div>
  );
};

export default Popular;
