import Topbar from '@/components/Topbar';
import Hero from '@/components/Hero';
import Popular from '@/components/Popular';
import HomeTripDetail from '@/components/HomeTripDetail';

export default function Home() {
  return (
    <div>
      <Topbar home={true} />
      <div className="w-full bg-gray-200 flex flex-col">
        <Hero />
        <Popular />
        <HomeTripDetail />
      </div>
    </div>
  );
}
