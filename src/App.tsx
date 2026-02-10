import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import MedicineMain from "./pages/Medicine/MedicineMain";
import GutMain from "./pages/Gut/GutMain";

export default function App() {
  const links = [
    { id: 1, label: "Home", url: "/" },
    { id: 2, label: "About", url: "/about" },
    { id: 3, label: "Services", url: "/services" },
  ];

  return (
    <div>
      <Navbar title="Medicine Tracker" links={links} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/medicine" element={<MedicineMain/>} />
        <Route path="/gut" element={<GutMain/>} />
        <Route path="*" element={<div style={{ padding: 20 }}>Not Found</div>} />
      </Routes>
    </div>
  );
}