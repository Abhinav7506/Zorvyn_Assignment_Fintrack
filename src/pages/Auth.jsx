import { useState } from "react";
import Signin from "../components/ui/Signin.jsx";
import Signup from "../components/ui/Signup.jsx";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer"

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-20">
        <div className="bg-white p-8 rounded-2xl shadow-md w-87.5">
        
        {/* Toggle */}
        <div className="flex justify-between mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 ${isLogin ? "font-bold border-b-2 border-black" : ""}`}
          >
            Sign In
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 ${!isLogin ? "font-bold border-b-2 border-black" : ""}`}
          >
            Sign Up
          </button>
        </div>

        {/* Render */}
          {isLogin ? <Signin /> : <Signup />}
        </div>
      </div>
      <Footer />
    </>
  );
}