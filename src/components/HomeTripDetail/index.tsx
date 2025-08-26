import { Calendar1Icon, CloudSun, Wallet } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const HomeTripDetail = () => {
  return (
    <div className="m-4">
      <div className="font-bold text-xl mb-2">Trip Detail: Lisbon</div>
      <div className="rounded-2xl overflow-hidden ">
        <div className="w-full h-96 relative">
          <Image
            src={'/images/lisbon.jpg'}
            alt={`Lisbon city image`}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-2 justify-around bg-blue-100 text-blue-950 p-3 sm:flex-row sm:gap-0">
          <div className="flex gap-2 items-center">
            <CloudSun size={20} />
            Mild-Sunny(mostly)
          </div>
          <div className="flex gap-2 items-center">
            <Calendar1Icon size={20} />
            Best: Mar-Jun
          </div>
          <div className="flex gap-2 items-center">
            <Wallet size={20} />
            ₹69000 for 5 days
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeTripDetail;
