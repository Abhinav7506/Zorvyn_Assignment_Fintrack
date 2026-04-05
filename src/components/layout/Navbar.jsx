import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-6xl fixed top-2 left-30 z-50 bg-amber-900 text-amber-50 border-b border-amber-900/40 rounded-3xl ">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-amber-50 text-2xl font-bold tracking-wide">
          FinTrack
        </h1>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-6 text-amber-200">
          
          <a href="#features" className="hover:text-amber-50 transition">
            Features
          </a>

          <a href="#" className="hover:text-amber-50 transition">
            About
          </a>

          {/* Buttons */}
          <Link
            to="/auth"
            className="px-4 py-2 border border-amber-200 text-amber-200 rounded-xl hover:bg-amber-700 hover:text-white transition"
          >
            Sign In
          </Link>

          <Link
            to="/auth"
            className="px-4 py-2 bg-amber-800 text-white rounded-xl font-semibold hover:bg-amber-700 transition"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}