"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight, Video, FileText } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-black text-white overflow-hidden relative">
      
      {/* Background Ambience */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-50%] left-[-20%] w-[100vw] h-[100vw] bg-[radial-gradient(circle,rgba(109,40,217,0.15)_0%,transparent_50%)] blur-[100px] z-0"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-30%] right-[-10%] w-[80vw] h-[80vw] bg-[radial-gradient(circle,rgba(236,72,153,0.1)_0%,transparent_50%)] blur-[80px] z-0"
      />

      {/* Navigation (Mock) */}
      <nav className="w-full flex justify-between items-center px-8 py-6 z-10 border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2 font-bold text-xl tracking-wide">
          <Sparkles className="text-purple-500" size={24} /> Try On <span className="text-pink-500">Me</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/auth" className="text-sm font-semibold hover:text-purple-400 transition-colors">Sign In</Link>
          <Link href="/auth" className="text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/10 px-5 py-2 rounded-full transition-all">Sign Up</Link>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-4 z-10">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 bg-white/5 backdrop-blur-md rounded-full mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
          <span className="text-xs font-semibold tracking-wider uppercase text-gray-300">V2 Platform Live</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight leading-tight"
        >
          AI Fashion <br className="md:hidden" />
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Try-On</span> Studio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12"
        >
          Experience your digital wardrobe. Upload a photo, select a product from our catalog, and let our Deep AI weave the reality.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link href="/tryon">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-full overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)] transition-all hover:-translate-y-1 flex items-center gap-2">
              <span className="relative z-10 flex items-center gap-2">Try On Me <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} /></span>
            </button>
          </Link>

          <Link href="/products">
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white font-bold text-lg rounded-full transition-all flex items-center gap-2">
              <Video size={20} /> Browse Products
            </button>
          </Link>
          
          <Link href="/how">
            <button className="px-8 py-4 hover:text-purple-400 text-gray-300 font-bold text-lg transition-colors flex items-center gap-2">
              <FileText size={20} /> How It Works
            </button>
          </Link>
        </motion.div>

      </div>
      
    </main>
  );
}
