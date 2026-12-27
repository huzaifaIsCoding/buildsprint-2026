import { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Plan } from './pages/Plan';
import { Results } from './pages/Results';
import { Journey } from './pages/Journey';
import { PlanResponse, PlanRequest, Itinerary, ExperienceCategory } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'explore' | 'plan' | 'results' | 'journey'>('home');
  const [serverStatus, setServerStatus] = useState<string>('Connecting to Rawaan backend...');

  // Shared application state
  const [planResponse, setPlanResponse] = useState<PlanResponse | null>(null);
  const [planRequest, setPlanRequest] = useState<PlanRequest | null>(null);
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);
  const [preselectedCategory, setPreselectedCategory] = useState<ExperienceCategory | undefined>(undefined);

  // Check health and connectivity
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        const engineLabel =
          data.aiIntelligence?.engine === 'gemini-vertex' && data.aiIntelligence?.liveIntegration
            ? 'Gemini 2.5 Flash (Vertex AI)'
            : 'Deterministic Validation Authority';
        setServerStatus(`Peshawar Connected • ${engineLabel}`);
      })
      .catch(() => {
        setServerStatus('Backend offline or port 3001 starting');
      });
  }, []);

  // Scroll to top on navigation
  const handleSelectTab = (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FBF8F3] text-stone-900 selection:bg-[#C25E38]/20 selection:text-[#78350F]">
      {/* Top Editorial Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        serverStatusText={serverStatus}
        hasActivePlan={!!planResponse}
      />

      {/* Main Page Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeTab === 'home' && (
          <Home onNavigate={handleSelectTab} />
        )}

        {activeTab === 'explore' && (
          <Explore
            onNavigateToPlan={() => handleSelectTab('plan')}
            onSelectExperienceForPlan={(exp) => {
              setPreselectedCategory(exp.category);
              handleSelectTab('plan');
            }}
          />
        )}

        {activeTab === 'plan' && (
          <Plan
            preselectedCategory={preselectedCategory}
            onPlanComplete={(res, req) => {
              setPlanResponse(res);
              setPlanRequest(req);
              handleSelectTab('results');
            }}
          />
        )}

        {activeTab === 'results' && (
          <Results
            planResponse={planResponse}
            planRequest={planRequest}
            onSelectItineraryForJourney={(itinerary) => {
              setSelectedItinerary(itinerary);
              handleSelectTab('journey');
            }}
            onBackToPlan={() => handleSelectTab('plan')}
          />
        )}

        {activeTab === 'journey' && (
          <Journey
            currentItinerary={selectedItinerary || planResponse?.options?.[0]}
            groupProfile={planRequest?.groupProfile}
            onPlanNewJourney={() => handleSelectTab('plan')}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <Footer onNavigate={handleSelectTab} />
    </div>
  );
}
