import { Link } from "react-router-dom";

import {
  FaHome,
  FaProjectDiagram,
  FaUser,
  FaLock,
  FaUserShield,
  FaMoon,
  FaSun
} from "react-icons/fa";

import { useState, useEffect } from "react";


function Sidebar() {


  // get saved theme

  const [darkMode, setDarkMode] = useState(

    localStorage.getItem("theme") === "dark"

  );


  // apply theme globally

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add("dark");

      localStorage.setItem("theme", "dark");

    }

    else {

      document.documentElement.classList.remove("dark");

      localStorage.setItem("theme", "light");

    }

  }, [darkMode]);


  return (


    <div className="bg-gray-900 dark:bg-black text-white w-64 h-screen p-6 fixed left-0 top-0">


      {/* Logo */}

      <h1 className="text-3xl font-bold text-blue-500 mb-10">

        StudentHub

      </h1>



      {/* Menu */}

      <ul className="space-y-6 text-lg">


        <Link to="/">

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">

            <FaHome />

            Dashboard

          </li>

        </Link>



        <Link to="/projects">

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">

            <FaProjectDiagram />

            Projects

          </li>

        </Link>



        <Link to="/profile">

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">

            <FaUser />

            Profile

          </li>

        </Link>



        <Link to="/login">

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">

            <FaLock />

            Login

          </li>

        </Link>



        <Link to="/admin">

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">

            <FaUserShield />

            Admin Panel

          </li>

        </Link>


      </ul>



      {/* Dark Mode Button */}


      <button

        onClick={() => setDarkMode(!darkMode)}

        className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded mt-12"

      >


        {darkMode ? <FaSun /> : <FaMoon />}


        {darkMode ? "Light Mode" : "Dark Mode"}


      </button>


    </div>


  );

}


export default Sidebar;