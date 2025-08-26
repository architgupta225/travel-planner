'use client';
import React from 'react';
import TripCard from '../TripCard';
import 'keen-slider/keen-slider.min.css';
import { useKeenSlider } from 'keen-slider/react';

const destinations = [
  {
    destination: 'Paris',
    image: '/images/paris.jpg',
    price: 120000,
    nights: '5 nights',
    totalDays: 5,
  },
  {
    destination: 'Bali',
    image: '/images/bali.jpg',
    price: 75000,
    nights: '7 nights',
    totalDays: 7,
  },
  {
    destination: 'USA',
    image: '/images/usa.jpg',
    price: 272000,
    nights: '6 nights',
    totalDays: 6,
  },
  {
    destination: 'Tokyo',
    image: '/images/tokyo.jpg',
    price: 178000,
    nights: '8 nights',
    totalDays: 8,
  },
  {
    destination: 'Kyoto',
    image: '/images/kyoto.jpg',
    price: 132000,
    nights: '6 nights',
    totalDays: 6,
  },
];

const Slider = ({ type }: { type: string }) => {
  const [sliderRef, instanceRef] = useKeenSlider(
    {
      drag: true,
      initial: 0,
      loop: true,
      slides: {
        perView: 1,
        spacing: 15,
      },
      breakpoints: {
        '(min-width: 640px)': {
          slides: {
            perView: 2,
            spacing: 15,
          },
        },
        '(min-width: 1024px)': {
          slides: {
            perView: 3,
            spacing: 15,
          },
        },
        '(min-width: 1280px)': {
          slides: {
            perView: 4,
            spacing: 15,
          },
        },
      },
    },
    [
      // add plugins here
    ]
  );
  return (
    <div>
      <div ref={sliderRef} className="keen-slider">
        {destinations.map((dest, index) => (
          <div key={index} className="keen-slider__slide">
            <TripCard
              destination={dest.destination}
              image={dest.image}
              price={dest.price}
              nights={dest.nights}
              totalDays={dest.totalDays}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
