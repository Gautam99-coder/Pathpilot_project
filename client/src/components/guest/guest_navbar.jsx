import { Link } from "react-router-dom";

export default function GuestNavbar() {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
          🚀 PathPilot
        </h1>

        {/* Menu */}
        <div className="flex space-x-8 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

{/* Buttons */}
<div className="space-x-4">

  <Link
    to="/login"
    className="text-indigo-600 font-medium hover:text-indigo-800 transition"
  >
    Login
  </Link>

  <Link
    to="/register"
    className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
  >
    Get Started
  </Link>

</div>

      </div>
    </nav>
  );
}