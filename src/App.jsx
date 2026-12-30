
import { BrowserRouter, Routes, Route } from "react-router-dom";

import APropos from "./components/APropos/APropos";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import NosMotos from "./components/NosMotos/NosMotos";
import NosMotosPage from "./pages/NosMotosPage";
import PourquoiNousChoisir from "./components/PourquoiNousChoisir/PourquoiNousChoisir";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Galerie from "./pages/Gallerie";

import SEO from "./components/SEO/SEO";

function HomePage() {
  return (
    <>
      <SEO
        title="KAS GOLD | Vente de motos et pièces de rechange à Butembo"
        description="Découvrez KAS GOLD à Butembo : explorez notre sélection de motos et de pièces de rechange. Contactez notre équipe pour obtenir des informations."
        path="/"
      />

      <Hero />
      <NosMotos />
      <PourquoiNousChoisir />
      <APropos />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/nos-motos" element={<NosMotosPage />} />
        <Route path="/gallerie" element={<Galerie />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
