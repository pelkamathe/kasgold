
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

function HomePage() {
  return (
    <>
      <Hero />
      <NosMotos />
      <PourquoiNousChoisir />
      <APropos />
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
