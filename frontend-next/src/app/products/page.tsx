"use client";

import { motion } from "framer-motion";
import { Search, Filter, ShoppingBag } from "lucide-react";
import Link from "next/link";

const MOCK_PRODUCTS = [
  { id: 1, name: "Midnight Silk Saree", price: "₹4,999", img: "https://images.unsplash.com/photo-1583391733959-b1ffdd349944?q=80&w=600&auto=format&fit=crop", cat: "Ethnic" },
  { id: 2, name: "Floral Summer Dress", price: "₹2,499", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop", cat: "Western" },
  { id: 3, name: "Urban Denim Jacket", price: "₹3,199", img: "https://images.unsplash.com/photo-1555069819-3bbf590b1c0b?q=80&w=600&auto=format&fit=crop", cat: "Casual" }
];

export default function Products() {
  return (
    <div className="min-h-screen bg-black text-white p-8 md:p-16">
       
       <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
         <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">The Collection</h1>
            <p className="text-gray-400">Powered by virtual trying rooms.</p>
         </div>

         <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input type="text" placeholder="Search catalog..." className="bg-white/5 border border-white/10 rounded-full py-3 px-10 focus:outline-none focus:border-white/30 text-sm w-64" />
            </div>
            <button className="bg-white/5 border border-white/10 rounded-full p-3 hover:bg-white/10 transition-colors">
               <Filter size={18} />
            </button>
         </div>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {MOCK_PRODUCTS.map((prod, i) => (
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: i * 0.1 }}
             key={prod.id} 
             className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/5 hover:border-white/20 transition-all"
           >
             <div className="aspect-[3/4] overflow-hidden relative">
                <img src={prod.img} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                
                {/* Advanced Hover Swipe Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-4">
                  <Link href={`/tryon?product=${prod.id}`}>
                    <button className="bg-white text-black font-bold py-3 px-6 rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-xl">
                      <ShoppingBag size={18} /> Try On Me 🪄
                    </button>
                  </Link>
                </div>
             </div>
             
             <div className="p-6 flex justify-between items-start">
                <div>
                  <p className="text-xs text-purple-400 font-bold tracking-widest uppercase mb-1">{prod.cat}</p>
                  <h3 className="text-xl font-semibold">{prod.name}</h3>
                </div>
                <div className="text-lg font-black">{prod.price}</div>
             </div>
           </motion.div>
         ))}
       </div>

    </div>
  );
}
