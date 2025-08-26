import React from 'react';
import HeroForm from '../HeroForm';

const Hero = () => {
  return (
    <div className="m-4">
      <div className="w-full h-max lg:h-96 py-6 px-2 bg-[url('/images/hero.jpg')] bg-cover bg-center rounded-lg relative flex items-center justify-center lg:py-0 lg:px-0">
        <div className="absolute z-10 inset-0 bg-gradient-to-b from-black/35 to-black/40 rounded-lg"></div>
        <div className="relative z-20 flex flex-col items-center justify-center text-center text-white">
          <div className="text-3xl font-bold mb-4">
            Plan your next getaway with intelligent recommendations
          </div>
          <HeroForm />
        </div>
      </div>
    </div>
  );
};

export default Hero;
