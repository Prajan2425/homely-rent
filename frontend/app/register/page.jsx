import Header from "@/components/Header";
import { AuthForm } from "@/components/live";

export default function Page() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 ">
        <AuthForm signup />
      </main>
    </>
  );
}
