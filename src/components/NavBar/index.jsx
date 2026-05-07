import { useState } from "react";
import { Link } from "react-router-dom";
function NavBar() {
    const [isLoggedIn, setIsLoggedIn] = useState("Login");
  return (
    <nav className="flex justify-end items-center">
      <ul className="Navbar flex justify-end gap-8">
        <li>
          <Link className="text-sm font-medium p-4" to="/">
            Home
          </Link>
          <Link className="text-sm font-medium p-4" to="/about">
            About
          </Link>
          <Link className="text-sm font-medium p-4" to="/contact">
            Contact
          </Link>
          <Link className="text-sm font-medium p-4" to="/cart">
            Cart
          </Link>
        </li>
      </ul>
      <button className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer ml-6" onClick={() => {isLoggedIn === "Login" ? setIsLoggedIn("Logout") : setIsLoggedIn("Login")}}>{isLoggedIn}</button>
    </nav>
  )
}

export default NavBar