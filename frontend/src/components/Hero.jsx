import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 2rem',
      overflow: 'hidden'
    }}>
      {/* Background ambient glowing spheres */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '40vw',
          height: '40vw',
          background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 60%)',
          filter: 'blur(60px)',
          opacity: 0.3,
          zIndex: 0,
        }}
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, var(--accent-secondary) 0%, transparent 60%)',
          filter: 'blur(80px)',
          opacity: 0.2,
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: '4rem' }}>
        <div style={{ flex: 1, paddingRight: '4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '1.5rem' }}
          >
            <Sparkles size={16} color="var(--accent-secondary)" />
            <span style={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>Next-Gen Virtual Fitting Room</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: '5rem', marginBottom: '1.5rem', letterSpacing: '-1px' }}
          >
            Try Before <br/> You <span style={{ background: 'var(--gradient-glow)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Buy</span>.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px' }}
          >
            Experience ultra-realistic AI fashion. Upload your photo and see how any outfit looks on you with perfect physics and lighting.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', gap: '1rem' }}
          >
            <button className="btn-glow" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.125rem' }}>
              Start Trying Outfits <ArrowRight size={20} />
            </button>
            <button style={{ padding: '12px 28px', borderRadius: '30px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontWeight: 600, transition: 'all 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.target.style.background='rgba(255,255,255,0.05)'} onMouseOut={(e) => e.target.style.background='transparent'}>
              Watch Demo
            </button>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ flex: 1, display: 'flex', justifyContent: 'center' }}
        >
          {/* A glassmorphism card representing the app interface / model */}
          <div className="glass" style={{ width: '400px', height: '550px', position: 'relative', overflow: 'hidden', padding: '1rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, background: 'linear-gradient(180deg, rgba(20,20,20,0.8), rgba(0,0,0,0.5))', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
               {/* Animated scanning line over a placeholder silhouette */}
               <motion.div 
                 animate={{ top: ['0%', '100%', '0%'] }}
                 transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                 style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'var(--accent-tertiary)', boxShadow: '0 0 15px 2px var(--accent-tertiary)', zIndex: 10 }}
               />
               <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                 <svg width="200" height="400" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 10 C60 10 65 20 65 30 C65 40 55 50 50 50 C45 50 35 40 35 30 C35 20 40 10 50 10 Z" fill="white" opacity="0.2"/>
                    <path d="M30 60 C30 50 70 50 70 60 L85 100 L75 110 L65 80 L65 190 C65 195 60 200 55 200 L45 200 C40 200 35 195 35 190 L35 80 L25 110 L15 100 L30 60 Z" fill="white" opacity="0.2"/>
                 </svg>
               </div>
               
               {/* Floating elements */}
               <motion.div
                 animate={{ y: [0, -10, 0] }}
                 transition={{ duration: 3, repeat: Infinity }}
                 className="glass"
                 style={{ position: 'absolute', bottom: '20px', left: '20px', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.4)' }}
               >
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }} />
                 <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Fabric matched</span>
               </motion.div>

               <motion.div
                 animate={{ y: [0, 10, 0] }}
                 transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                 className="glass"
                 style={{ position: 'absolute', top: '20px', right: '20px', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.4)' }}
               >
                 <Sparkles size={14} color="var(--accent-secondary)" />
                 <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>AI Draping</span>
               </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
