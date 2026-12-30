import Header from "@/components/Header";
import { Detail } from "@/components/live";

export default async function Page({ params }) {
  const { id } = await params;
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 ">
        <Detail id={id} />
      </main>
    </>
  );
}
