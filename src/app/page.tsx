import { Header } from '@/components/header';
import Dashboard from '@/components/dashboard';
import { getDieselPrices } from '@/lib/data';

export default async function Home() {
  const statePriceData = await getDieselPrices();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Dashboard initialData={statePriceData} />
      </main>
    </div>
  );
}
