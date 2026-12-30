import Header from "@/components/Header";
import { Search, Listings } from "@/components/live";

export default function Page() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-full"><Search /></div>
        <Listings all />
      </main>
    </>
  );
}
