
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import APropos from "./components/APropos/APropos";
import Header from './components/Header/Header'
import Hero from "./components/Hero/Hero";
import NosMotos from "./components/NosMotos/NosMotos";
import NosMotosPage from "./pages/NosMotosPage";
import PourquoiNousChoisir from "./components/PourquoiNousChoisir/PourquoiNousChoisir";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Galerie from "./pages/Gallerie";
function HomePage() {
  return (
    <>
      <Hero />
      <NosMotos />
      <PourquoiNousChoisir />
      <APropos />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/nos-motos"
          element={<NosMotosPage />}
        />
        <Route path="/gallerie" element={<Galerie />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
