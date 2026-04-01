"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Users, TrendingUp, Settings, LogOut, PackageSearch, Heart, ShoppingBag, Plus } from "lucide-react";

export default function Dashboard() {
  // In a real app, this role is fetched from the Node Express JWT Token payload 
  const [role, setRole] = useState<"owner" | "customer">("owner");

  return (
    <div className="min-h-screen bg-black text-white flex">
       
       {/* Sidebar Navigation */}
       <div className="w-64 border-r border-white/10 p-6 flex flex-col h-screen sticky top-0 bg-white/5 backdrop-blur-md z-10">
          <h2 className="text-2xl font-black mb-10 tracking-tight">Try On <span className="text-purple-500">Me</span></h2>
          
          <nav className="flex-1 space-y-2">
            {role === "owner" ? (
              <>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-500/20 text-purple-400 font-bold transition-colors"><TrendingUp size={18}/> Analytics</button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 transition-colors"><PackageSearch size={18}/> Products</button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 transition-colors"><Users size={18}/> Customers</button>
              </>
            ) : (
              <>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-cyan-500/20 text-cyan-400 font-bold transition-colors"><ShoppingBag size={18}/> My Try-Ons</button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 transition-colors"><Heart size={18}/> Wishlist</button>
              </>
            )}
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 transition-colors"><Settings size={18}/> Settings</button>
          </nav>
          
          <div className="pt-6 border-t border-white/10">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-400 transition-colors"><LogOut size={18}/> Sign Out</button>
            <button onClick={() => setRole(r => r === "owner" ? "customer" : "owner")} className="text-xs text-gray-600 mt-4 underline w-full text-center">Toggle View (Mock Route)</button>
          </div>
       </div>

       {/* Main Content Area */}
       <div className="flex-1 p-10 overflow-auto">
          
          {role === "owner" ? (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <header className="mb-10 flex justify-between items-center">
                 <div>
                   <h1 className="text-3xl font-bold">Brand Owner Dashboard</h1>
                   <p className="text-gray-400">Welcome back to your Virtual Storefront Command Center.</p>
                 </div>
                 <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)]"><Plus size={18} /> Add Product</button>
               </header>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                   <p className="text-gray-400 text-sm font-semibold mb-2">Total Virtual Try-Ons</p>
                   <h3 className="text-4xl font-black">12,450</h3>
                 </div>
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                   <p className="text-gray-400 text-sm font-semibold mb-2">Conversion Rate</p>
                   <h3 className="text-4xl font-black text-green-400">24.8%</h3>
                 </div>
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                   <p className="text-gray-400 text-sm font-semibold mb-2">Active Products</p>
                   <h3 className="text-4xl font-black text-purple-400">142</h3>
                 </div>
               </div>

               {/* Widget Code Snippet */}
               <div className="bg-black/50 border border-purple-500/30 rounded-2xl p-8 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />
                 <h3 className="text-lg font-bold mb-2">Embed Our E-Commerce Widget</h3>
                 <p className="text-gray-400 mb-6 max-w-2xl">Copy this code snippet and inject it into your Shopify or WooCommerce product page `&lt;head&gt;` tags to enable the Try On Me floating action button.</p>
                 
                 <div className="bg-[#0d0d0d] p-4 rounded-xl border border-white/10 flex justify-between items-center group relative z-10">
                   <code className="text-pink-400 text-sm font-mono">&lt;script src="https://api.tryonme.com/widget/v1/loader.js" data-clientId="FASHIONX_992"&gt;&lt;/script&gt;</code>
                   <button className="text-gray-500 hover:text-white transition-colors p-2"><Copy size={18} /></button>
                 </div>
               </div>
             </motion.div>
          ) : (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <header className="mb-10">
                 <h1 className="text-3xl font-bold">My Digital Wardrobe</h1>
                 <p className="text-gray-400">Review your recent Try-Ons and personalized style recommendations.</p>
               </header>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1,2,3].map(i => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=600&auto=format&fit=crop" alt="Try On Result" className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6">
                        <h4 className="text-lg font-bold mb-1">Evening Gown Analysis</h4>
                        <p className="text-sm text-cyan-400 font-semibold mb-4">Recommended Size: M</p>
                        <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl transition-all">Buy Origin Look</button>
                      </div>
                    </div>
                 ))}
               </div>
             </motion.div>
          )}

       </div>
    </div>
  );
}
