import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import LiveDemo from './components/LiveDemo';
import Testimonials from './components/Testimonials';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import TryOn from './pages/TryOn';
import Admin from './pages/Admin';
import './App.css';

function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <LiveDemo />
      <Testimonials />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/try-on" element={<TryOn />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
