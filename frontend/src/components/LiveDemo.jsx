import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const LiveDemo = () => {
  return (
    <section id="demo" style={{ padding: '8rem 2rem', position: 'relative', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1, minWidth: '300px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-tertiary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Interactive Demo
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>See the <span style={{ color: 'var(--accent-primary)' }}>Magic</span> in Action.</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Our dual-pipeline AI preserves your facial identity and body structure while perfectly draping complex garments like sarees, dresses, and suits.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {['100% Identity Preservation', 'Accurate Saree Pleats & Pallu', 'Realistic Cloth Physics', 'Sub-second Processing Preview'].map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--gradient-glow)' }} />
                {item}
              </li>
            ))}
          </ul>
          <button className="btn-glow" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '14px 32px' }}>
            <Play size={20} fill="currentColor" /> Try Demo Now
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}
        >
          {/* Faux Auto-playing Demo Interface */}
          <div className="glass" style={{ width: '100%', maxWidth: '500px', height: '600px', borderRadius: '24px', position: 'relative', overflow: 'hidden', padding: '1rem' }}>
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, #1a1a2e, #16213e)', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
              
              {/* Left Side: Original Person */}
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '50%', borderRight: '2px solid rgba(255,255,255,0.1)' }}>
                <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.5)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', zIndex: 10 }}>Original</div>
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>
                 <svg width="100" height="200" viewBox="0 0 100 200" fill="none">
                    <path d="M50 30 C55 30 60 40 60 50 C60 60 55 70 50 70 C45 70 40 60 40 50 C40 40 45 30 50 30 Z" fill="white"/>
                    <path d="M40 80 C40 75 60 75 60 80 L75 140 L65 140 L60 100 L60 190 C60 195 55 200 50 200 C45 200 40 195 40 190 L40 100 L35 140 L25 140 L40 80 Z" fill="white"/>
                 </svg>
                </div>
              </div>

              {/* Right Side: Generated Output */}
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', overflow: 'hidden' }}>
                 <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--accent-primary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', zIndex: 10, fontWeight: 'bold' }}>AI Try-On</div>
                 <motion.div 
                   animate={{ opacity: [0.5, 1, 0.5] }}
                   transition={{ duration: 4, repeat: Infinity }}
                   style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.6 }}
                 >
                   <svg width="100" height="200" viewBox="0 0 100 200" fill="none">
                      <path d="M50 30 C55 30 60 40 60 50 C60 60 55 70 50 70 C45 70 40 60 40 50 C40 40 45 30 50 30 Z" fill="white"/>
                      {/* Stylized dress/saree overlay */}
                      <path d="M40 80 C40 75 60 75 60 80 L80 140 L70 145 L65 110 L65 190 C65 195 55 200 50 200 C45 200 35 195 35 190 L35 110 L30 145 L20 140 L40 80 Z" fill="#ec4899" opacity="0.8"/>
                   </svg>
                 </motion.div>

                 {/* Simulated scanning effect on right side */}
                 <motion.div 
                   animate={{ top: ['0%', '100%', '0%'] }}
                   transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                   style={{ position: 'absolute', left: 0, right: 0, height: '20px', background: 'linear-gradient(180deg, transparent, rgba(236,72,153,0.5), transparent)', zIndex: 10 }}
                 />
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default LiveDemo;
