'use client';
import Topbar from '@/components/Topbar';
import TripItinerary from '@/components/TripItinerary';
import { Plan } from '@/type';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

const toTitleCase = (text: string) =>
  text
    .split(' ')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

// Component that uses useSearchParams
const TripDetailsContent = () => {
  const searchParams = useSearchParams();
  const [tripDetails, setTripDetails] = useState<{
    destination: string;
    dates: string;
    budget: string;
    totalDays: number;
    plan: Plan;
    isCached?: boolean;
    cachedAt?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTripDetails = async () => {
      try {
        const destination = searchParams.get('destination');
        const dates = searchParams.get('dates') || '';
        const budget = searchParams.get('budget');
        const totalDays = searchParams.get('totalDays');
        const planData = searchParams.get('plan');
        const isCached = searchParams.get('cached') === 'true';
        const cachedAt = searchParams.get('cachedAt');

        if (destination && dates && budget && totalDays) {
          let plan: Plan = null;

          if (planData) {
            try {
              plan = JSON.parse(decodeURIComponent(planData));
            } catch (e) {
              console.error('Error parsing plan data:', e);
            }
          }

          setTripDetails({
            destination: toTitleCase(decodeURIComponent(destination)),
            dates: decodeURIComponent(dates),
            budget,
            totalDays: parseInt(totalDays),
            plan,
            isCached,
            cachedAt: cachedAt ? decodeURIComponent(cachedAt) : undefined,
          });
        } else {
          setError('Trip details not found');
        }
      } catch (err) {
        setError('Failed to load trip details');
        console.error('Error fetching trip details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTripDetails();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0077C8] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your travel plan...</p>
        </div>
      </div>
    );
  }

  if (error || !tripDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">
            {error || 'Trip details not found'}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#0077C8] text-white px-6 py-3 rounded-lg hover:bg-[#005a9e] transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-200">
      <Topbar />
      <TripItinerary tripDetails={tripDetails} />
    </div>
  );
};

// Main page component with Suspense boundary
const TripDetailsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0077C8] mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your travel plan...</p>
          </div>
        </div>
      }
    >
      <TripDetailsContent />
    </Suspense>
  );
};

export default TripDetailsPage;
