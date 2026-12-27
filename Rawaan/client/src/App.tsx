import { useState, useEffect } from 'react';
import { Compass, Sparkles, MapPin, Route, ArrowRight, ShieldCheck, Clock, Users, Coins } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'explore' | 'plan' | 'results' | 'journey'>('home');
  const [serverStatus, setServerStatus] = useState<string>('Checking backend...');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        setServerStatus(`Connected: ${data.service} (${data.stage})`);
      })
      .catch(() => {
        setServerStatus('Backend offline or starting up (port 3001)');
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF7F2] text-stone-900">
      {/* Top Banner Navigation */}
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-lg bg-amber-800 flex items-center justify-center text-amber-100 font-bold text-xl shadow-sm">
              ر
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-stone-900">Rawaan</span>
              <span className="ml-1.5 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                Peshawar
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'home', label: 'Home', icon: Compass },
              { id: 'explore', label: 'Explore', icon: MapPin },
              { id: 'plan', label: 'Plan', icon: Sparkles },
              { id: 'results', label: 'Compare', icon: Route },
              { id: 'journey', label: 'Active Journey', icon: Clock },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-800 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* System Health / Stage 1 Status Pill */}
        <div className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Stage 1 Foundation: {serverStatus}</span>
        </div>

        {activeTab === 'home' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-2xl bg-stone-900 text-white p-8 sm:p-12 shadow-lg">
              <div className="relative z-10 max-w-2xl space-y-4">
                <span className="text-amber-400 font-medium text-sm tracking-wider uppercase">
                  GDG Peshawar BuildSprint 2026 • Local Experiences
                </span>
                <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight leading-tight">
                  Peshawar’s living pulse, orchestrated with intelligence.
                </h1>
                <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
                  Discover heritage alleys, authentic street feasts, artisan bazaars, and scenic retreats with real budgets, true walking accessibility, and intelligent replanning when life happens.
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveTab('plan')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all shadow-md"
                  >
                    <span>Plan Your Experience</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-sm transition-all"
                  >
                    <span>Explore Curated Spots</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Feature Cards Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900">Family & Mobility Aware</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Generates itineraries respecting grandparents with limited steps, children needing rest stops, and real family group dynamics.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <Coins className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900">Deterministic PKR Budgeting</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  No hallucinated prices. Strict deterministic constraint math ensures plans strictly honor your allocated spending limit.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center">
                  <Route className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900">Adaptive Re-Routing</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Rain, heavy traffic, or sudden venue closures? Rawaan intelligently swaps remaining stops via Gemini function calling without exceeding your budget.
                </p>
              </div>
            </section>
          </div>
        )}

        {activeTab !== 'home' && (
          <div className="p-12 text-center rounded-2xl border border-dashed border-stone-300 bg-white space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-serif text-xl font-bold">
              {activeTab.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-serif font-bold text-stone-900 capitalize">{activeTab} View Ready</h2>
            <p className="text-stone-600 max-w-md mx-auto text-sm">
              Stage 1 project foundation and routing scaffolded successfully. Core logic, dataset integration, and Gemini function calling will be bound in Stage 2.
            </p>
            <button
              onClick={() => setActiveTab('home')}
              className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 transition-colors"
            >
              Return to Overview
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-6 bg-white text-stone-500 text-xs text-center">
        <div className="max-w-6xl mx-auto px-4">
          Rawaan (رواں) • Built for GDG Peshawar BuildSprint 2026 (Category 4: Local Experiences)
        </div>
      </footer>
    </div>
  );
}
