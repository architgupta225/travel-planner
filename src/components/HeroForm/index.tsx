'use client';
import React, { useEffect, useState } from 'react';
import { MapPin, CalendarDays, Wallet, Route, Loader2 } from 'lucide-react';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { DateRangePicker } from 'react-date-range';
import { addDays, differenceInDays } from 'date-fns';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const HeroForm = () => {
  const router = useRouter();
  const [selectionRange, setSelectionRange] = useState([
    {
      startDate: new Date(),
      endDate: addDays(new Date(), 7),
      key: 'selection',
    },
  ]);
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [totalDays, setTotalDays] = useState(0);
  const [budget, setBudget] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDateSelect = (item: {
    selection: { startDate: Date; endDate: Date; key: string };
  }) => {
    const selectedStart = item.selection.startDate;
    const selectedEnd = item.selection.endDate;

    const start = selectedStart <= selectedEnd ? selectedStart : selectedEnd;
    const end = selectedStart <= selectedEnd ? selectedEnd : selectedStart;

    setSelectionRange([{ ...item.selection, startDate: start, endDate: end }]);

    const startDate = start.toLocaleDateString();
    const endDate = end.toLocaleDateString();
    setDates(`${startDate} - ${endDate}`);

    const countDays = differenceInDays(end, start) + 1;
    setTotalDays(countDays);
    if (
      item.selection.startDate.getTime() !== item.selection.endDate.getTime()
    ) {
      setShowDatePicker(false);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!destination.trim()) {
      newErrors.destination = 'Destination is required';
    }
    if (!dates.trim()) {
      newErrors.dates = 'Dates are required';
    }
    if (!budget.trim()) {
      newErrors.budget = 'Budget is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      try {
        const response = await axios.post('/api/travel-plan', {
          destination: destination.trim(),
          totalDays,
          budget,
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
          budget: encodeURIComponent(budget),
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
    }
  };

  return (
    <div className="bg-white flex gap-2 p-3 text-black rounded-lg w-full mx-3">
      <form
        onSubmit={handleSubmit}
        className="w-full bg-white flex flex-col gap-3 text-black lg:flex lg:flex-row"
      >
        <div className="w-full flex flex-col items-start ">
          <div className="w-full relative ">
            <input
              id="destination"
              type="text"
              placeholder="Where to?"
              value={destination}
              onChange={e => setDestination(e.target.value)}
              className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:bg-gray-50 transition-colors ${
                errors.destination ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>
          {errors.destination && (
            <span className="text-red-500 text-sm">{errors.destination}</span>
          )}
        </div>
        <div className="w-full flex flex-col items-start">
          <div className="w-full relative">
            <input
              id="dates"
              type="text"
              placeholder="When?"
              value={dates}
              onClick={() => setShowDatePicker(!showDatePicker)}
              readOnly
              className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:bg-gray-50 transition-colors ${
                errors.dates ? 'border-red-500' : 'border-gray-300'
              }`}
            />

            <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>

          {showDatePicker && (
            <div className="absolute top-full left-0 z-10 mt-1">
              <DateRangePicker
                ranges={selectionRange}
                onChange={item => handleDateSelect(item)}
                showSelectionPreview={true}
                moveRangeOnFirstSelection={false}
              />
            </div>
          )}
          {errors.dates && (
            <span className="text-red-500 text-sm">{errors.dates}</span>
          )}
        </div>
        <div className="w-full flex flex-col items-start">
          <div className="w-full relative">
            <input
              id="budget"
              type="text"
              placeholder="How much(in INR)?"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:bg-gray-50 transition-colors ${
                errors.budget ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            <Wallet className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>
          {errors.budget && (
            <span className="text-red-500 text-sm">{errors.budget}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full px-4 py-2 rounded flex items-center justify-center lg:ml-2 gap-2 transition-colors ${
            isSubmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-[#0077C8] hover:bg-[#005a9e] cursor-pointer'
          } text-white`}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating Plan...
            </>
          ) : (
            <>
              <Route size={16} />
              Plan My Trip
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default HeroForm;
