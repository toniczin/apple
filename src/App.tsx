import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/sections/Hero/Hero";
import { Design } from "@/sections/Design/Design";
import { Ecosystem } from "@/sections/Ecosystem/Ecosystem";

export default function App() {
  return (
    <>
      <Nav />

      <main>
        <h1 className="hidden">iPhone 15 Pro and iPhone 15 Pro Max</h1>

        <Hero />

        <Design />

        <Ecosystem />
      </main>

      <Footer />
    </>
  );
}
