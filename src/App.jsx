import { Routes, Route } from "react-router-dom";
import Header from "./Componets/Header/Header";
import Navbar from "./Componets/Navbar/Navbar";
import Footer from "./Componets/Footer/Footer";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Contact from "./Pages/Contact";
import Male from "./Pages/Contact";
import Female from "./Pages/Contact";

const App = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        
        <Route path="/products/male" element={<Male />} />
        <Route path="/products/female" element={<Female />} />
        
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
