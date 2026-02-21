import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [open, setOpen] = useState(false);

  return (

    <nav className="bg-gray-900 px-8 py-4 flex justify-between items-center">

      <h1 className="text-3xl font-bold text-blue-500">
        StudentHub
      </h1>

      <ul className="hidden md:flex gap-8 text-lg">

        <li className="hover:text-blue-400 cursor-pointer">Home</li>

        <li className="hover:text-blue-400 cursor-pointer">Login</li>

        <li className="hover:text-blue-400 cursor-pointer">Register</li>

      </ul>

      <div
        className="md:hidden cursor-pointer"
        onClick={() => setOpen(!open)}
      >

        {open ? <FaTimes size={24} /> : <FaBars size={24} />}

      </div>

    </nav>

  );
}

export default Navbar;