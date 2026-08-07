import { useState } from "react";
import type { Category } from "./data/catalogue";
import { Header } from "./components/layout/Header";
import { MobileActions } from "./components/layout/MobileActions";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Trust } from "./components/sections/Trust";
import { Collections } from "./components/sections/Collections";
import { Catalogue } from "./components/catalogue/Catalogue";
import { CustomDesign } from "./components/sections/CustomDesign";
import { Rates } from "./components/sections/Rates";
import { Visit } from "./components/sections/Visit";
import { Contact } from "./components/sections/Contact";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Collections
          onSelect={(value) => setActiveCategory(value as Category)}
        />
        <Catalogue active={activeCategory} onSelect={setActiveCategory} />
        <Trust />
        <CustomDesign />
        <Rates />
        <Visit />
        <Contact />
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
