import React from 'react';
import { motion } from 'framer-motion';
import { History, Heart, Settings, LogOut, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex' }}>
      {/* Sidebar Layout */}
      <aside style={{ width: '280px', background: 'var(--bg-secondary)', padding: '2rem', display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--accent-primary)' }}>Try On</span> Me
        </h2>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: 'white', fontWeight: 600, textAlign: 'left', cursor: 'pointer' }}>
            <History size={20} /> Past Try-Ons
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'transparent', color: 'var(--text-secondary)', fontWeight: 500, textAlign: 'left', transition: 'all 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color='white'; e.currentTarget.style.background='rgba(255,255,255,0.02)'}} onMouseOut={(e) => { e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.background='transparent'}}>
            <Heart size={20} /> Saved Outfits
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'transparent', color: 'var(--text-secondary)', fontWeight: 500, textAlign: 'left', transition: 'all 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color='white'; e.currentTarget.style.background='rgba(255,255,255,0.02)'}} onMouseOut={(e) => { e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.background='transparent'}}>
            <Settings size={20} /> Account Settings
          </button>
        </nav>

        <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', color: 'var(--error)', fontWeight: 600, textAlign: 'left', background: 'rgba(239,68,68,0.1)' }}>
          <LogOut size={20} /> Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '3rem 4rem', overflowY: 'auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome, User 👋</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Ready to try on something new today?</p>
          </div>
          <button onClick={() => navigate('/try-on')} className="btn-glow" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} /> New Try-On
          </button>
        </header>

        {/* Mock Grid for Past Try-Ons */}
        <section>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Your Recent Looks</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -5 }}
                className="glass"
                style={{ padding: '0.5rem', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}
              >
                <div style={{ height: '300px', background: 'linear-gradient(45deg, var(--bg-secondary), var(--bg-tertiary))', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', position: 'relative' }}>
                  <span style={{ opacity: 0.3 }}>Look #{item}</span>
                  {/* Heart Icon Overlay */}
                  <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '50%' }}>
                    <Heart size={16} color={item === 1 ? "var(--error)" : "white"} fill={item === 1 ? "var(--error)" : "transparent"} />
                  </div>
                </div>
                <div style={{ padding: '0 0.5rem 0.5rem' }}>
                  <p style={{ fontWeight: 600 }}>Summer Dress</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>Generated 2 days ago</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
