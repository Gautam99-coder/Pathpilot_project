import { Link } from "react-router-dom";
import { Bell, Menu } from "lucide-react";
import { useState } from "react";

export default function UserNavbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/user/home"
          className="flex items-center gap-2 text-indigo-600 font-bold text-lg"
        >
          🚀 PathPilot
        </Link>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <Link to="/user/home" className="hover:text-indigo-600 transition">
            Home
          </Link>

          <Link to="/user/career-path" className="hover:text-indigo-600 transition">
            Features
          </Link>

          <Link to="/user/resources" className="hover:text-indigo-600 transition">
            Resources
          </Link>

          <Link to="/user/about" className="hover:text-indigo-600 transition">
            About
          </Link>

          <Link to="/user/contact" className="hover:text-indigo-600 transition">
            Contact
          </Link>

        </div>


        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Notification */}
          <button className="relative text-gray-600 hover:text-indigo-600 transition">

            <Bell size={20} />

            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>

          </button>


          {/* User Avatar */}
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-semibold cursor-pointer">
            RP
          </div>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={24} />
          </button>

        </div>

      </div>


      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden bg-white border-t">

          <div className="flex flex-col px-6 py-4 space-y-4 text-gray-700 font-medium">

            <Link to="/user/home">Home</Link>

            <Link to="/user/career-path">Features</Link>

            <Link to="/user/resources">Resources</Link>

            <Link to="/user/about">About</Link>

            <Link to="/user/contact">Contact</Link>

          </div>

        </div>

      )}

    </nav>
  );
}