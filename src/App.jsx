import MainPage from "./pages/MainPage";
import CharactersPage from "./pages/CharactersPage";
import CharacterDetailPage from "./pages/CharacterDetailPage";
import AdventuresPage from "./pages/AdventuresPage";
import StoriesPage from "./pages/StoriesPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/characters/:id" element={<CharacterDetailPage />} />
        <Route path="/adventures" element={<AdventuresPage />} />
        <Route path="/stories" element={<StoriesPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
