import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Priya Sharma",
    role: "Fashion Enthusiast",
    text: "The saree draping precision is unbelievable! It looks exactly like I'm wearing it in a studio.",
    rating: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Style Blogger",
    text: "I was skeptical about AI try-ons looking fake, but Try On Me blew my mind.",
    rating: 5
  },
  {
    name: "Rahul Verma",
    role: "Regular Shopper",
    text: "Saved so much time on returns! The size recommendation and fit visualization are perfect.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" style={{ padding: '8rem 2rem', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80vw', height: '400px', background: 'radial-gradient(circle, var(--accent-secondary) 0%, transparent 70%)', opacity: 0.1, filter: 'blur(100px)', zIndex: 0 }} />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>What Users <span style={{ color: 'var(--accent-primary)' }}>Say</span></h2>
        </div>

        {/* CSS Carousel / Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass"
              style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={20} color="var(--warning)" fill="var(--warning)" />)}
              </div>
              <p style={{ fontSize: '1.125rem', fontStyle: 'italic', flex: 1 }}>"{review.text}"</p>
              <div>
                <h4 style={{ fontWeight: 600, fontSize: '1.2rem' }}>{review.name}</h4>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginTop: '8rem', textAlign: 'center', padding: '4rem 2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Ready for the Next Generation of Fashion?</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
            Join thousands of users experiencing ultra-realistic virtual try-ons.
          </p>
          <button className="btn-glow" style={{ fontSize: '1.25rem', padding: '16px 40px' }}>
            Start Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
