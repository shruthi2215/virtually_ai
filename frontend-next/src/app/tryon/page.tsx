"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { Upload, Activity, Ruler, Scale, Wand2, CheckCircle, Send, Bot, User, Shirt } from "lucide-react";
import TryOnCanvas from "@/components/TryOnCanvas";

const CATALOG = [
  { id: "saree_1", name: "Silk Saree", cat: "Ethnic", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=200&auto=format&fit=crop" },
  { id: "kurti_1", name: "Cotton Kurti", cat: "Casual", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=200&auto=format&fit=crop" },
  { id: "dress_1", name: "Evening Gown", cat: "Luxury", img: "https://images.unsplash.com/photo-1566160983935-7c0823528859?q=80&w=200&auto=format&fit=crop" },
  { id: "bra_1", name: "Lace Inner", cat: "Innerwear", img: "https://images.unsplash.com/photo-1622618991746-95af12ea6645?q=80&w=200&auto=format&fit=crop" }
];

export default function TryOn() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [selectedGarment, setSelectedGarment] = useState<string | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [autoDelete, setAutoDelete] = useState(false);

  // --- Gemini Stylist Chatbot State ---
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'ai'|'user', text: string}[]>([
    { role: 'ai', text: "Stunning fit! 🪄 I'm your Gemini AI Stylist. Curious about color matching or specific accessories for this look?" }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping, result]);

  const handleUpload = async () => {
    if (!image || !height || !weight || !selectedGarment || !autoDelete) return;
    
    // Privacy & Safe Filter: Do not allow Innerwear
    const targetGarment = CATALOG.find(g => g.id === selectedGarment);
    if (targetGarment?.cat === "Innerwear") {
      setErrorMsg("Innerwear items cannot be selected for Virtual Try-On due to strict privacy constraints.");
      return;
    }
    
    setIsProcessing(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("height", height);
      formData.append("weight", weight);
      formData.append("garmentId", selectedGarment);

      // Node.js API proxy
      const res = await axios.post("http://localhost:5000/api/tryon", formData);
      if (res.data.success) {
        setResult(res.data);
      } else {
        throw new Error(res.data.error || "Generation unsuccessful");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.response?.data?.error || err.message || "The AI Engine failed to generate the photo. Please check backend logs or HF token.");
      setResult(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null); 
    }
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isTyping) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput("");
    setIsTyping(true);

    try {
      const res = await axios.post("/api/chat", { message: userMsg });
      setChatMessages(prev => [...prev, { role: 'ai', text: res.data.reply }]);
    } catch(err) {
      setChatMessages(prev => [...prev, { role: 'ai', text: "Connection to Gemini failed." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 flex flex-col items-center overflow-x-hidden relative">
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <TryOnCanvas />
      </div>

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6 relative z-10">
         <h1 className="text-3xl md:text-4xl font-bold mb-2">Virtual <span className="text-purple-500">Fitting Room</span></h1>
         <p className="text-sm text-gray-400">Provide your metrics and select a garment to trial.</p>
         <p className="text-xs text-pink-400 font-bold mt-1">✨ Exact pose & identity preservation active.</p>
      </motion.div>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 relative z-10">
        
        {/* LEFT COLUMN: UPLOAD & INPUTS */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="flex-1 bg-white/10 border border-white/20 rounded-3xl p-6 backdrop-blur-xl shadow-2xl flex flex-col">
           
           <div className="mb-6">
             <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Your Photo</label>
             {/* REDUCED HEIGHT: h-64 gives a wide compact rectangle preventing overly large cards */}
             <div className="relative border-2 border-dashed border-white/20 hover:border-purple-500 transition-colors rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer overflow-hidden group bg-black/40">
               {preview ? (
                 <img src={preview} alt="Upload" className="absolute inset-0 w-full h-full object-contain p-2 opacity-90 group-hover:opacity-50 transition-opacity" />
               ) : (
                 <Upload className="text-gray-500 mb-2" size={32} />
               )}
               <span className="relative z-10 font-bold text-sm bg-black/80 px-4 py-2 rounded-full border border-white/10 shadow-xl">{preview ? "Change Photo" : "Browse Files"}</span>
               <input type="file" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleImageChange} accept="image/*" />
             </div>
           </div>

           <div className="grid grid-cols-2 gap-4 mb-6">
             <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider"><Ruler size={14}/> Height (cm)</label>
                <input type="number" placeholder="170" value={height} onChange={(e)=>setHeight(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500 text-sm" />
             </div>
             <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider"><Scale size={14}/> Weight (kg)</label>
                <input type="number" placeholder="65" value={weight} onChange={(e)=>setWeight(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500 text-sm" />
             </div>
           </div>

           {/* ADDED: GARMENT SELECTION LIST */}
           <div className="mb-6">
             <label className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider"><Shirt size={14}/> Select Trial Garment</label>
             <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                {CATALOG.map(garment => (
                   <div 
                     key={garment.id}
                     onClick={() => setSelectedGarment(garment.id)}
                     className={`relative min-w-[100px] h-[120px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all shrink-0 ${selectedGarment === garment.id ? 'border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                   >
                      <img src={garment.img} alt={garment.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-2">
                         <p className="text-[10px] font-bold truncate">{garment.name}</p>
                      </div>
                      {selectedGarment === garment.id && (
                        <div className="absolute top-1 right-1 bg-purple-500 rounded-full p-0.5"><CheckCircle size={10} color="white" /></div>
                      )}
                   </div>
                ))}
             </div>
           </div>

           {/* ADDED: PRIVACY CHECKBOX */}
           <div className="mb-4">
              <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox" 
                  checked={autoDelete} 
                  onChange={(e) => setAutoDelete(e.target.checked)} 
                  className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 ring-offset-black bg-white/10"
                />
                <span className="font-semibold">Auto-Delete My Data</span>
                <span className="text-xs text-green-400 font-normal opacity-80">(Purges image from servers instantly)</span>
              </label>
           </div>

           <button 
             onClick={handleUpload} 
             disabled={!preview || !height || !weight || !selectedGarment || !autoDelete || isProcessing}
             className="w-full py-4 mt-auto bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-transform active:scale-95 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
           >
             {isProcessing ? <Activity className="animate-spin" size={18} /> : <Wand2 size={18} />}
             {isProcessing ? "Mapping Pose & Applying Fabric..." : "Generate Perfect Fit"}
           </button>
        </motion.div>

        {/* RIGHT COLUMN: RESULTS & CHATBOT */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex flex-col">
           <h3 className="text-lg font-bold mb-4 flex items-center justify-between">
             Try-On Output
             {result && <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full border border-green-500/30">Pose & Identity Locked</span>}
           </h3>
           
           <AnimatePresence mode="wait">
             {errorMsg && (
               <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-red-400 text-sm mb-4">
                 ⚠️ <strong>Processing Blocked:</strong> {errorMsg}
               </motion.div>
             )}

             {!result && !isProcessing && !errorMsg && (
               <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col items-center justify-center text-gray-500">
                 <Wand2 size={40} className="mb-3 opacity-50" />
                 <p className="text-sm">Select a garment to render your customized fit.</p>
               </motion.div>
             )}
             
             {isProcessing && !result && (
               <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-purple-400 text-sm font-semibold animate-pulse">Safeguarding facial features & draping fabric...</p>
               </motion.div>
             )}

             {result && (
               <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-4 flex-1">
                 
                 {/* Visual AI Result */}
                 <div className="h-64 rounded-xl overflow-hidden border border-white/20 relative shadow-[0_0_30px_rgba(236,72,153,0.2)] bg-black/50">
                   <img src={result.image} className="w-full h-full object-contain p-2" alt="Final Fit" />
                   <div className="absolute top-2 right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">Ultra Realistic</div>
                 </div>

                 {/* Recommendations Summary */}
                 <div className="bg-black/30 rounded-xl p-4 border border-white/5 text-sm space-y-2">
                   <div className="flex justify-between items-center mb-1">
                     <span className="text-gray-400 font-semibold text-xs uppercase tracking-widest">Calculated Real Size</span>
                     <span className="font-black text-green-400">{result.size}</span>
                   </div>
                   {result.suggestions.map((sug: string, i: number) => (
                     <div key={i} className="flex items-start gap-2">
                       <span className="text-purple-400 shrink-0">✦</span>
                       <p className="text-gray-300 text-xs leading-relaxed">{sug}</p>
                     </div>
                   ))}
                 </div>

                 {/* Gemini Stylist Chatbot Interface */}
                 <div className="flex-1 flex flex-col border border-white/10 rounded-2xl bg-black/40 overflow-hidden min-h-[200px] relative">
                    <div className="bg-purple-900/30 p-2.5 border-b border-white/10 flex items-center gap-2">
                      <Bot className="text-pink-400" size={16} />
                      <span className="text-xs font-bold tracking-wide">Gemini Stylist</span>
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-3 space-y-3 max-h-40 custom-scrollbar">
                      {chatMessages.map((msg, i) => (
                        <div key={i} className={`flex max-w-[90%] ${msg.role === 'ai' ? 'mr-auto items-start gap-2' : 'ml-auto flex-row-reverse items-end gap-2'}`}>
                           <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-white/20'}`}>
                              {msg.role === 'ai' ? <Bot size={10} /> : <User size={10} />}
                           </div>
                           <div className={`p-2.5 rounded-xl text-xs leading-relaxed shadow-lg ${msg.role === 'ai' ? 'bg-white/5 rounded-tl-none border border-white/10' : 'bg-purple-600 rounded-tr-none'}`}>
                              {msg.text}
                           </div>
                        </div>
                      ))}
                      {isTyping && (
                         <div className="flex mr-auto items-start gap-2 max-w-[85%]">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center"><Bot size={10} /></div>
                            <div className="p-2 bg-white/10 rounded-xl rounded-tl-none border border-white/5 flex gap-1">
                               <span className="w-1 h-1 rounded-full bg-gray-400 animate-bounce" style={{animationDelay:'0ms'}}></span>
                               <span className="w-1 h-1 rounded-full bg-gray-400 animate-bounce" style={{animationDelay:'150ms'}}></span>
                               <span className="w-1 h-1 rounded-full bg-gray-400 animate-bounce" style={{animationDelay:'300ms'}}></span>
                            </div>
                         </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    <div className="p-2 border-t border-white/10 bg-black/60 flex items-center gap-2">
                       <input 
                         type="text" 
                         value={chatInput}
                         onChange={(e) => setChatInput(e.target.value)}
                         onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                         placeholder="Ask styling advice..."
                         className="flex-1 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs focus:outline-none focus:border-purple-500 transition-colors"
                       />
                       <button onClick={handleSendMessage} disabled={!chatInput.trim() || isTyping} className="p-1.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full disabled:opacity-50 hover:scale-105 transition-transform">
                          <Send size={14} />
                       </button>
                    </div>
                 </div>

               </motion.div>
             )}
           </AnimatePresence>
        </motion.div>

      </div>
      
      {/* Scrollbar styling */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { height: 4px; width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
      `}} />
    </div>
  );
}
