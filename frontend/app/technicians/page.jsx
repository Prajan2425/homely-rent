import Header from "@/components/Header";
import { Services } from "@/components/more";

export default function Page() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <h1 className="font-headline text-headline-md mb-6">Find a technician</h1>
        <Services kind="technicians" />
      </main>
    </>
  );
}
