// import { useState } from "react";
// import { Link } from "react-router-dom"; // <-- import Link

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleNav = () => setIsOpen(!isOpen);

//   return (
//     <div>
//       {/* Top bar */}
//       <div className="topbar">
//         <button className="menu-btn" onClick={toggleNav}>
//           ☰ Menu
//         </button>
//         <div className="brand">WEYANTUS ELECTRONICS</div>
//       </div>

//       {/* Collapsible vertical navbar */}
//       <nav className={`navbar ${isOpen ? "open" : ""}`}>
//         <ul className="nav-links">
//           {/* Replace <li> with <Link> */}
//           <li>
//             <Link to="/" onClick={() => setIsOpen(false)}>
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link to="/collections" onClick={() => setIsOpen(false)}>
//               Products
//             </Link>
//           </li>
//           <li>
//             <Link to="/contact" onClick={() => setIsOpen(false)}>
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </nav>
//     </div>
//   );
// }

// export default Navbar;


import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => setIsOpen(!isOpen);

  return (
    <div>
      {/* Top bar */}
      <div className="topbar">
        <button className="menu-btn" onClick={toggleNav}>
          ☰ Menu
        </button>
        <div className="brand">WEYANTUS ELECTRONICS</div>
      </div>

      {/* Collapsible vertical navbar */}
      <nav className={`navbar ${isOpen ? "open" : ""}`}>
        <ul className="nav-links">
          <li>
            <Link to="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" onClick={() => setIsOpen(false)}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;