import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Wand2, ShoppingBag } from 'lucide-react';

const steps = [
  {
    icon: <Upload size={32} color="var(--accent-tertiary)" />,
    title: 'Upload Photo',
    desc: 'Take a quick selfie or upload a full-body picture. We ensure your data is secure.'
  },
  {
    icon: <Wand2 size={32} color="var(--accent-secondary)" />,
    title: 'AI Draping',
    desc: 'Our advanced AI maps the clothing to your body with perfect physics, folds, and lighting.'
  },
  {
    icon: <ShoppingBag size={32} color="var(--accent-primary)" />,
    title: 'Find Your Fit',
    desc: 'Get precise size recommendations and matching accessories tailored to your look.'
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" style={{ padding: '8rem 2rem', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>How It <span style={{ color: 'var(--accent-secondary)' }}>Works</span></h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            Experience the future of shopping in three simple steps.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass"
              style={{
                padding: '3rem 2rem',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--gradient-glow)', opacity: 0.5 }} />
              
              <div style={{ 
                width: '80px', height: '80px', margin: '0 auto 2rem', 
                background: 'rgba(255,255,255,0.05)', borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center' 
              }}>
                {step.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
