import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Users, Shirt, Settings, LogOut, TrendingUp, CheckCircle, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('analytics');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{ width: '280px', background: 'var(--bg-secondary)', padding: '2rem', display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--accent-tertiary)' }}>Admin</span> Panel
        </h2>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {[
            { id: 'analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
            { id: 'users', icon: <Users size={20} />, label: 'Manage Users' },
            { id: 'catalog', icon: <Shirt size={20} />, label: 'Clothing Catalog' },
            { id: 'settings', icon: <Settings size={20} />, label: 'Platform Controls' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px',
                background: activeTab === tab.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                fontWeight: activeTab === tab.id ? 600 : 500,
                textAlign: 'left', transition: 'all 0.2s', cursor: 'pointer'
              }}
            >
              <div style={{ color: activeTab === tab.id ? 'var(--accent-tertiary)' : 'inherit' }}>{tab.icon}</div>
              {tab.label}
            </button>
          ))}
        </nav>

        <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', color: 'var(--text-secondary)', fontWeight: 500, textAlign: 'left', background: 'transparent', cursor: 'pointer' }}>
          <LogOut size={20} /> Exit Admin
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '3rem 4rem', overflowY: 'auto' }}>
        <header style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', textTransform: 'capitalize' }}>{activeTab}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome to the management interface.</p>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'analytics' && (
            <motion.div key="analytics" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              {/* KPIS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                {[
                  { label: "Daily Users", value: "1,245", growth: "+12%" },
                  { label: "Total Try-Ons", value: "34,921", growth: "+45%" },
                  { label: "Conversion Rate", value: "8.4%", growth: "+2.1%" },
                  { label: "Popular Outfits", value: "125", growth: "New items" }
                ].map((kpi, i) => (
                  <div key={i} className="glass" style={{ padding: '2rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{kpi.label}</p>
                    <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 700 }}>{kpi.value}</h3>
                    <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', fontWeight: 600 }}>
                      <TrendingUp size={16} /> {kpi.growth}
                    </span>
                  </div>
                ))}
              </div>

              {/* Charts Mock */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="glass" style={{ padding: '2rem', height: '400px', display: 'flex', flexDirection: 'column' }}>
                   <h3 style={{ marginBottom: '2rem' }}>Generations Over Time</h3>
                   <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '2%', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                     {[40, 60, 45, 80, 50, 90, 100].map((h, j) => (
                        <div key={j} style={{ flex: 1, height: `${h}%`, background: 'var(--gradient-glow)', borderRadius: '4px 4px 0 0', opacity: 0.8 }} />
                     ))}
                   </div>
                </div>
                <div className="glass" style={{ padding: '2rem', height: '400px' }}>
                   <h3 style={{ marginBottom: '2rem' }}>Recent Users</h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      {[1,2,3,4].map(u => (
                         <div key={u} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                           <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                           <div style={{ flex: 1 }}>
                             <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>User #{100+u}</p>
                             <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Generated 4 items</p>
                           </div>
                         </div>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'catalog' && (
            <motion.div key="catalog" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
                <button className="btn-glow" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Upload size={20} /> Upload New Item
                </button>
              </div>
              <div className="glass" style={{ padding: '1rem' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Item Thumbnail</th>
                      <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Name</th>
                      <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Category</th>
                      <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Try-Ons count</th>
                      <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Red Silk Saree', cat: 'Ethnic', count: '1,432' },
                      { name: 'Blue Denim Jacket', cat: 'Casual', count: '945' },
                      { name: 'Floral Summer Dress', cat: 'Dresses', count: '2,104' },
                    ].map((item, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)' }} />
                        </td>
                        <td style={{ padding: '1rem', fontWeight: 600 }}>{item.name}</td>
                        <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{item.cat}</td>
                        <td style={{ padding: '1rem' }}>{item.count}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--success)', background: 'rgba(16,185,129,0.1)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>
                            <CheckCircle size={14} /> Approved
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
               <div className="glass" style={{ padding: '3rem', maxWidth: '800px' }}>
                  <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Platform Variables</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    <div>
                      <h4 style={{ marginBottom: '1rem' }}>AI Usage Limits</h4>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                        <div>
                           <p style={{ fontWeight: 600 }}>Free Tier Daily Limit</p>
                           <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Number of generations allowed per free user per day</p>
                        </div>
                        <input type="number" defaultValue={5} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '8px 16px', borderRadius: '8px', width: '80px', textAlign: 'center' }} />
                      </div>
                    </div>

                    <div>
                      <h4 style={{ marginBottom: '1rem' }}>API Integrations</h4>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                        <div>
                           <p style={{ fontWeight: 600 }}>Shopify Integration Hook</p>
                           <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Enable or disable webhook broadcasts</p>
                        </div>
                        <button style={{ background: 'var(--success)', border: 'none', color: 'white', padding: '8px 24px', borderRadius: '20px', fontWeight: 600, cursor: 'pointer' }}>Enabled</button>
                      </div>
                    </div>

                    <button className="btn-glow" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Save Changes</button>
                  </div>
               </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default Admin;
