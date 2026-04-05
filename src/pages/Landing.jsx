import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer"
import Auth from "./Auth";

function Landing() {
  return (
    <>
        <div className="min-h-screen bg-lime-100 text-gray-900">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-col items-center justify-between">
        
     
        <div className="max-w-full mt-8">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Track Your Finances Smarter
          </h1>

              <p className="mt-6 text-lg text-gray-600">
            Gain insights into your spending, manage transactions, and take control of your financial future.
          </p>

          <div className="mt-8 ml-72 flex gap-4 ">
            <Link to="/Auth">
                <button className="bg-amber-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-amber-700 transition">
              Get Started
            </button>
            </Link>
            <Link to="/auth">
                <button className="border border-amber-900 text-amber-900 px-6 py-3 rounded-xl hover:bg-amber-900 hover:text-white transition">
              Sign In
            </button>
            </Link>
          </div>
        </div>

      </div>
        <div className="w-full bg-lime-200/60">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white shadow-sm border border-lime-200 p-6">
              <p className="text-sm text-gray-600">Monthly Processing Volume</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">₹18.4M</p>
              <p className="mt-2 text-sm text-amber-700">+12.3% vs last month</p>
            </div>
            <div className="rounded-2xl bg-white shadow-sm border border-lime-200 p-6">
              <p className="text-sm text-gray-600">Avg. Transaction Time</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">1.8s</p>
              <p className="mt-2 text-sm text-amber-700">Stable across 30 days</p>
            </div>
            <div className="rounded-2xl bg-white shadow-sm border border-lime-200 p-6">
              <p className="text-sm text-gray-600">Active Integrations</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">42</p>
              <p className="mt-2 text-sm text-amber-700">+5 new this quarter</p>
            </div>
          </div>
        </div>
      <Footer/>
      
    </div>
    </>
  )
}

export default Landing
