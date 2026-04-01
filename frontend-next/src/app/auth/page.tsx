"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight, Sparkles, Building2, User } from "lucide-react";

export default function Auth() {
  const [role, setRole] = useState<"customer" | "owner">("customer");
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background glow specific to Auth */}
      <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,transparent_50%)] blur-[100px] z-0" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative z-10"
      >
        <div className="text-center mb-8">
           <h2 className="text-3xl font-extrabold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h2>
           <p className="text-gray-400">Access your digital fitting room & wardrobe.</p>
        </div>

        {/* Role Selector for Signup */}
        {!isLogin && (
          <div className="flex bg-black/50 p-1 rounded-xl mb-8 border border-white/10 h-14">
            <button 
              onClick={() => setRole("customer")}
              className={`flex-1 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all ${role === "customer" ? "bg-white/10 text-white shadow-xl" : "text-gray-500 hover:text-gray-300"}`}
            >
              <User size={18} /> Shopper
            </button>
            <button 
              onClick={() => setRole("owner")}
              className={`flex-1 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all ${role === "owner" ? "bg-white/10 text-white shadow-xl" : "text-gray-500 hover:text-gray-300"}`}
            >
              <Building2 size={18} /> Brand Owner
            </button>
          </div>
        )}

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <input type="text" placeholder="Full Name" className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-cyan-500 transition-colors" />
          )}
          
          <input type="email" placeholder="Email Address" className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-cyan-500 transition-colors" />
          <input type="password" placeholder="Password" className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-cyan-500 transition-colors" />

          <AnimatePresence>
            {!isLogin && role === "owner" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
                <input type="text" placeholder="Company Name" className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-pink-500 transition-colors" />
                <select className="w-full bg-black/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-pink-500 transition-colors text-gray-400">
                   <option value="">Select Brand Type...</option>
                   <option value="ethnic">Indian Ethnic Wear</option>
                   <option value="western">Western / Casuals</option>
                   <option value="luxury">Luxury Couture</option>
                </select>
              </motion.div>
            )}
          </AnimatePresence>

          <button className="w-full py-4 mt-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex justify-center items-center gap-2 group">
            {isLogin ? "Sign In" : "Register"} <MoveRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500">
           {isLogin ? "New to the platform?" : "Already have an account?"}{" "}
           <button onClick={() => setIsLogin(!isLogin)} className="text-white font-semibold hover:text-cyan-400 transition-colors">
             {isLogin ? "Sign Up" : "Sign In"}
           </button>
        </p>

      </motion.div>
    </div>
  );
}
