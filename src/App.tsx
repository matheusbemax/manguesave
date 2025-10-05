import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Char from "./pages/Char";
import MapPage from "./pages/MapPage";
import AlexStory from "./pages/AlexStory";
import "./App.css";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Char />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/alex-story" element={<AlexStory />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
