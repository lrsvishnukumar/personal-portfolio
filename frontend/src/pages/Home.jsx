import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import AbstractBackground from '../components/AbstractBackground.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Certifications from '../components/Certifications.jsx';
import Achievements from '../components/Achievements.jsx';
import Education from '../components/Education.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import { RefreshCw, AlertTriangle } from 'lucide-react';

export default function Home() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPortfolio = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getPortfolio();
      setPortfolio(data);
    } catch (err) {
      setError(err.message || 'Unable to connect to the portfolio API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#05070e] text-slate-300">
        <AbstractBackground />
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
        <p className="mt-4 font-mono text-xs tracking-wider text-slate-400">
          Loading portfolio...
        </p>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#05070e] px-4 text-center">
        <AbstractBackground />
        <div className="glass-card max-w-md rounded-2xl p-8">
          <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
          <h1 className="mt-4 font-display text-xl font-bold text-white">
            Portfolio Data Unavailable
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            {error || 'Could not retrieve portfolio data from the backend server.'}
          </p>
          <button
            type="button"
            onClick={loadPortfolio}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <AbstractBackground />
      <Navbar fullName={portfolio.about?.full_name} />
      <main>
        <Hero about={portfolio.about} />
        <About about={portfolio.about} />
        <Skills skills={portfolio.skills} />
        <Projects projects={portfolio.projects} />
        <Certifications certifications={portfolio.certifications} />
        <Achievements achievements={portfolio.achievements} />
        <Education education={portfolio.education} />
        <Contact about={portfolio.about} />
      </main>
      <Footer about={portfolio.about} />
    </div>
  );
}
