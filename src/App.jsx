import { Route, Routes } from "react-router-dom";
import Home from "./components/Hero";
import About from "./components/About";
import Navbar from "./components/shared/Navber";

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
