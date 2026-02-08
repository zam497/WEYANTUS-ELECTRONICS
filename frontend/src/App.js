import "./App.css";
import { Routes, Route } from "react-router-dom"; // Add this line
import Home from "./pages/Home";
import Products from "./pages/Products_API";   // Add this
import Contact from "./pages/contact";           // Add this
import Navbar from "./components/Navbar";

function App() {
  return (
    <>   
      <Navbar />
      
      <div className="main-content">
        {/* Replace <Home /> with routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </div>
    </>
  );
}

export default App;