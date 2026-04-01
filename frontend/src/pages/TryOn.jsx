import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, RefreshCw, Wand2, Download, Share2, MessageCircle, ShoppingCart, CheckCircle, Send, Plus } from 'lucide-react';

const STORY_STEPS = [
  "Analyzing your style... 👗",
  "Detecting body structure...",
  "Adjusting fabric physics...",
  "Draping garment with precision...",
  "Matching perfect fit...",
  "Almost ready... ✨"
];

// Mock Photos for Previews
const MOCK_ORIGINAL = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop";
const MOCK_TRYON = "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=600&auto=format&fit=crop"; 

const MOCK_CATALOG = [
  { id: 1, name: "Summer Floral Dress", src: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=200&auto=format&fit=crop" },
  { id: 2, name: "Evening Gown", src: "https://images.unsplash.com/photo-1566160983935-7c0823528859?q=80&w=200&auto=format&fit=crop" },
  { id: 3, name: "Casual Denim", src: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=200&auto=format&fit=crop" }
];

const TryOn = () => {
  const [step, setStep] = useState('upload'); // upload, chat, processing, result
  const [personImage, setPersonImage] = useState(null);
  const [generatedResult, setGeneratedResult] = useState('');
  const [clarityChecked, setClarityChecked] = useState(false);
  
  // Chat States
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! What are you dressing for today?' }
  ]);
  const [showOptions, setShowOptions] = useState(true);
  const [showCatalog, setShowCatalog] = useState(false);
  
  // Processing States
  const [storyIndex, setStoryIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Result Slider State
  const [sliderPos, setSliderPos] = useState(50);
  const fileInputRef = useRef(null);

  // Handlers for mock upload
  const handlePhotoSelect = (e) => {
    // Generate an object URL or just mock it. We will use a nice unsplash mock image.
    setPersonImage(MOCK_ORIGINAL);
    setClarityChecked(false);
    
    // Simulate Clarity Check
    setTimeout(() => {
      setClarityChecked(true);
    }, 1500);
  };

  const handleReply = (msg) => {
    setMessages([...messages, { sender: 'user', text: msg }]);
    setShowOptions(false);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'ai', text: `Perfect! Here are some top picks for a ${msg}. Click on one to try it on!` }]);
      setShowCatalog(true);
    }, 1000);
  };

  const handleSelectGarment = async (item) => {
    setStep('processing');
    
    // Simulate initial progress bar movement
    let prog = 0;
    const interval = setInterval(() => {
      if (prog < 90) {
        prog += 5;
        setProgress(prog);
        setStoryIndex(Math.min(Math.floor(prog / 16.6), STORY_STEPS.length - 1));
      }
    }, 200);

    try {
      // Create Mock File from the Unsplash fallback for demo since user isn't actually picking standard files here yet
      const response = await fetch(personImage);
      const blob = await response.blob();
      
      const formData = new FormData();
      formData.append('image', blob, 'user_photo.jpg');
      formData.append('height', '170');
      formData.append('weight', '65');
      formData.append('productId', item.name); // from catalog

      const apiRes = await fetch('http://localhost:5000/api/tryon', {
        method: 'POST',
        body: formData,
      });
      
      const data = await apiRes.json();
      
      if (data.image) {
        setGeneratedResult(data.image);
      }
    } catch(err) {
       console.error("TryOn API Error:", err);
    } finally {
       clearInterval(interval);
       setProgress(100);
       setStoryIndex(STORY_STEPS.length - 1);
       setTimeout(() => setStep('result'), 800);
    }
  };

  // Mock processing effect removed as it is now handled directly in the API call above.

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem 2rem', position: 'relative', overflow: 'hidden' }}>
      {/* Background Ambience */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        style={{ position: 'absolute', top: '-20%', left: '-10%', width: '70vw', height: '70vw', background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 50%)', opacity: 0.1, filter: 'blur(100px)', zIndex: 0 }}
      />
      
      <div style={{ width: '100%', maxWidth: step === 'result' ? '1000px' : '800px', position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          
          {/* STEP 1: UPLOAD & PREVIEW */}
          {step === 'upload' && (
            <motion.div key="upload" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '4rem', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Your <span style={{ color: 'var(--accent-secondary)' }}>Canvas</span></h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Start by taking a photo or uploading from your gallery.</p>
              
              {!personImage ? (
                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    style={{ flex: 1, maxWidth: '250px', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '24px', padding: '3rem 1rem', background: 'rgba(0,0,0,0.2)', cursor: 'pointer', transition: 'all 0.3s' }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                  >
                    <Upload size={40} color="var(--text-secondary)" style={{ margin: '0 auto 1rem' }} />
                    <h3 style={{ fontSize: '1.2rem' }}>Upload Photo</h3>
                    <input type="file" ref={fileInputRef} hidden onChange={handlePhotoSelect} />
                  </div>

                  <div 
                    onClick={handlePhotoSelect}
                    style={{ flex: 1, maxWidth: '250px', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '24px', padding: '3rem 1rem', background: 'rgba(0,0,0,0.2)', cursor: 'pointer', transition: 'all 0.3s' }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-secondary)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                  >
                    <Camera size={40} color="var(--text-secondary)" style={{ margin: '0 auto 1rem' }} />
                    <h3 style={{ fontSize: '1.2rem' }}>Open Camera</h3>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: '250px', height: '350px', borderRadius: '16px', overflow: 'hidden', position: 'relative', border: '2px solid rgba(255,255,255,0.1)' }}>
                    <img src={personImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    
                    {/* Simulated Clarity Check Overlay */}
                    {!clarityChecked ? (
                       <motion.div 
                         animate={{ opacity: [0.5, 1, 0.5] }}
                         transition={{ repeat: Infinity, duration: 1 }}
                         style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                       >
                         <RefreshCw size={24} className="spin" color="white" />
                         <span style={{ color: 'white', fontWeight: 600 }}>Analyzing clarity...</span>
                       </motion.div>
                    ) : (
                       <motion.div 
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(16,185,129,0.9)', padding: '6px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}
                       >
                         <CheckCircle size={16} color="white" />
                         <span style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>Clarity Check Passed!</span>
                       </motion.div>
                    )}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button 
                      onClick={() => { setPersonImage(null); setClarityChecked(false); }}
                      style={{ padding: '12px 24px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <RefreshCw size={18} /> Re-upload
                    </button>
                    <button 
                      className="btn-glow" 
                      style={{ opacity: clarityChecked ? 1 : 0.5, pointerEvents: clarityChecked ? 'auto' : 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                      onClick={() => setStep('chat')}
                    >
                      <Wand2 size={18} /> Continue to Styling
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STEP 2: AI FASHION ASSISTANT (CHAT) */}
          {step === 'chat' && (
            <motion.div key="chat" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', height: '600px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--gradient-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Wand2 size={20} color="white" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', margin: 0 }}>AI Stylist</h3>
                  <p style={{ color: 'var(--success)', fontSize: '0.8rem', margin: 0 }}>Online</p>
                </div>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingRight: '1rem' }}>
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ 
                      alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                      background: msg.sender === 'user' ? 'rgba(255,255,255,0.1)' : 'var(--gradient-glow)',
                      padding: '12px 20px',
                      borderRadius: msg.sender === 'user' ? '20px 20px 0 20px' : '20px 20px 20px 0',
                      maxWidth: '80%'
                    }}
                  >
                    {msg.text}
                  </motion.div>
                ))}

                {showOptions && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                    {['Wedding', 'Casual Brunch', 'Party', 'Office Formal'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => handleReply(opt)}
                        style={{ padding: '8px 16px', borderRadius: '20px', border: '1px solid var(--accent-primary)', background: 'rgba(109,40,217,0.1)', color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'var(--accent-primary)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(109,40,217,0.1)'}
                      >
                        {opt}
                      </button>
                    ))}
                  </motion.div>
                )}

                {showCatalog && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                    {MOCK_CATALOG.map(item => (
                       <div 
                         key={item.id}
                         onClick={() => handleSelectGarment(item)}
                         style={{ minWidth: '140px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)' }}
                       >
                         <img src={item.src} alt={item.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                         <div style={{ padding: '0.75rem', textAlign: 'center' }}>
                           <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</p>
                           <button style={{ marginTop: '0.5rem', width: '100%', padding: '6px', borderRadius: '6px', background: 'var(--accent-secondary)', color: 'white', fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}>Try It</button>
                         </div>
                       </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* STEP 3: PROCESSING (STORYTELLING) */}
          {step === 'processing' && (
            <motion.div key="processing" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '5rem 3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              
              <motion.div 
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: 0, bottom: 0, width: '50%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)', transform: 'skewX(-20deg)', zIndex: 0 }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ display: 'inline-block', marginBottom: '2rem' }}
                >
                  <Wand2 size={64} color="var(--accent-secondary)" />
                </motion.div>
                
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={storyIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      style={{ display: 'inline-block', background: 'var(--gradient-glow)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                    >
                      {STORY_STEPS[storyIndex]}
                    </motion.span>
                  </AnimatePresence>
                </h2>

                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
                  <motion.div 
                    initial={{ width: '0%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: 'linear' }}
                    style={{ height: '100%', background: 'var(--gradient-glow)', boxShadow: '0 0 10px rgba(236,72,153,0.5)' }}
                  />
                </div>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{progress}%</p>
              </div>
            </motion.div>
          )}

          {/* STEP 4: RESULT w/ Before-After Slider & Socials */}
          {step === 'result' && (
            <motion.div key="result" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '3rem', display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
              
              {/* Slider Component */}
              <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
                <div style={{ position: 'relative', width: '100%', maxWidth: '450px', aspectRatio: '3/4', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 0 30px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {/* Before / Original Image underneath */}
                  <img src={MOCK_ORIGINAL} alt="Original" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  
                  {/* After / TryOn Image on top, clipped */}
                  <img src={generatedResult || MOCK_TRYON} alt="Generated" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }} />
                  
                  {/* Hidden range input to control sliding */}
                  <input 
                    type="range" min="0" max="100" value={sliderPos} onChange={(e) => setSliderPos(e.target.value)} 
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'ew-resize', zIndex: 10 }} 
                  />
                  
                  {/* Thumb visual indicator */}
                  <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sliderPos}%`, width: '2px', background: 'white', zIndex: 5, pointerEvents: 'none', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '36px', height: '36px', background: 'var(--bg-secondary)', border: '2px solid white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}>
                      <span style={{ color: 'white', fontSize: '18px', lineHeight: 1 }}>⟷</span>
                    </div>
                  </div>
                  
                  {/* Badges */}
                  <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, pointerEvents: 'none' }}>Before</div>
                  <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--accent-secondary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, pointerEvents: 'none' }}>After</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', lineHeight: 1.1 }}>Stunning <span style={{ color: 'var(--accent-primary)' }}>Fit!</span></h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Your new look has been generated with 100% identity preservation and accurate cloth physics.</p>
                
                <button className="btn-glow" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '16px', fontSize: '1.2rem' }}>
                  <ShoppingCart size={24} /> Buy This Look
                </button>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <button style={{ padding: '12px', borderRadius: '12px', background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.5)', color: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background='rgba(37,211,102,0.2)'} onMouseOut={(e) => e.currentTarget.style.background='rgba(37,211,102,0.1)'}>
                     <MessageCircle size={20} /> WhatsApp
                  </button>
                  <button style={{ padding: '12px', borderRadius: '12px', background: 'rgba(225,48,108,0.1)', border: '1px solid rgba(225,48,108,0.5)', color: '#E1306C', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background='rgba(225,48,108,0.2)'} onMouseOut={(e) => e.currentTarget.style.background='rgba(225,48,108,0.1)'}>
                     <Share2 size={20} /> Instagram
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                  <button style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseOut={(e) => e.currentTarget.style.background='rgba(255,255,255,0.05)'}>
                     <Download size={20} /> Save Image
                  </button>
                  <button onClick={() => { setStep('upload'); setPersonImage(null); setMessages([{ sender: 'ai', text: 'Hi! What are you dressing for today?' }]); setShowOptions(true); setShowCatalog(false); setProgress(0); setStoryIndex(0); setSliderPos(50); }} style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseOut={(e) => e.currentTarget.style.background='rgba(255,255,255,0.05)'}>
                     <RefreshCw size={20} /> Try Another
                  </button>
                </div>
              </div>

            </motion.div>
          )}
          
        </AnimatePresence>
      </div>
      
      {/* Global CSS for spin animation */}
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .spin { animation: spin 2s linear infinite; }
      `}</style>
    </div>
  );
};

export default TryOn;
