import axios from 'axios';
import Image from 'next/image';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addDays } from 'date-fns';

interface TripCardProps {
  destination: string;
  image: string;
  price: number;
  nights: string;
  totalDays: number;
}

const TripCard = ({
  destination,
  image,
  price,
  nights,
  totalDays,
}: TripCardProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate dates similar to HeroForm: today to today + totalDays
  const today = new Date();
  const endDate = addDays(today, totalDays);
  const startDate = today.toLocaleDateString();
  const endDateString = endDate.toLocaleDateString();
  const dates = `${startDate} - ${endDateString}`;

  const handlePopularClick = async (
    destination: string,
    price: number,
    totalDays: number
  ) => {
    setIsSubmitting(true);

    try {
      const response = await axios.post('/api/travel-plan', {
        destination: destination.trim(),
        totalDays,
        budget: price,
      });

      console.log('API Response:', response.data);

      if (response.data.error) {
        throw new Error(response.data.error);
      }

      const planData = response.data.plan;
      const isCached = response.data.cached || false;
      const cachedAt = response.data.cachedAt;

      const queryParams = new URLSearchParams({
        destination: encodeURIComponent(destination),
        dates: encodeURIComponent(dates),
        budget: encodeURIComponent(price),
        totalDays: totalDays.toString(),
        plan: encodeURIComponent(JSON.stringify(planData)),
        cached: isCached.toString(),
        cachedAt: cachedAt ? encodeURIComponent(cachedAt) : '',
      });

      router.push(`/trip-details?${queryParams.toString()}`);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to generate travel plan. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="relative flex flex-col w-[300px] h-[300px] rounded-2xl overflow-hidden shadow-md cursor-pointer"
      onClick={() => handlePopularClick(destination, price, totalDays)}
    >
      <div className="relative w-full h-[300px]">
        <Image
          src={image}
          alt={`${destination} city image`}
          fill
          className="object-cover"
        />
      </div>
      <div className="bg-white flex items-center justify-between px-3 py-2 flex-1">
        <div className="font-bold text-lg">{destination}</div>
        <div className="flex flex-col items-center">
          <div className="bg-blue-100 text-xs font-light rounded-4xl px-3 py-1 text-blue-950">
            From ₹{price}/-
          </div>
          <div className="text-xs font-extralight">for {nights}</div>
        </div>
      </div>

      {isSubmitting && (
        <div className="absolute inset-0 bg-black opacity-80 flex items-center justify-center rounded-2xl z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      )}
    </div>
  );
};

export default TripCard;
