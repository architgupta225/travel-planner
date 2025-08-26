import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const Topbar = ({ home }: { home?: boolean | null }) => {
  return (
    <div className="w-full h-16 bg-white flex items-center justify-between px-4 shadow-sm ">
      {home ? (
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">Voyager AI</div>
        </div>
      ) : (
        <div className="w-full flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={20} />
            <div className="hidden md:block">Back to Home</div>
          </Link>
          <div className="text-2xl font-bold">Voyager AI</div>
          <div></div>
        </div>
      )}
    </div>
  );
};

export default Topbar;
