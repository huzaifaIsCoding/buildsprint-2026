import { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Plan } from './pages/Plan';
import { Results } from './pages/Results';
import { Journey } from './pages/Journey';
import { PlanResponse, PlanRequest, Itinerary, ExperienceCategory } from './types';

const getInitialTab = (): 'home' | 'explore' | 'plan' | 'results' | 'journey' => {
  const clean = window.location.pathname.replace(/^\//, '').toLowerCase() || window.location.hash.replace(/^#/, '').toLowerCase();
  if (clean === 'explore' || clean === 'plan' || clean === 'results' || clean === 'journey') {
    return clean;
  }
  return 'home';
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'explore' | 'plan' | 'results' | 'journey'>(getInitialTab);
  const [serverStatus, setServerStatus] = useState<string>('Connecting to Rawaan backend...');

  // Shared application state
  const [planResponse, setPlanResponse] = useState<PlanResponse | null>(null);
  const [planRequest, setPlanRequest] = useState<PlanRequest | null>(null);
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);
  const [preselectedCategory, setPreselectedCategory] = useState<ExperienceCategory | undefined>(undefined);
  const [exploreQuery, setExploreQuery] = useState<string | undefined>(undefined);

  // Check health and connectivity
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then(() => {
        setServerStatus('Peshawar Connected • 32 Authentic Venues');
      })
      .catch(() => {
        setServerStatus('Peshawar Guide Ready');
      });

    const handlePopState = () => {
      setActiveTab(getInitialTab());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to top on navigation and sync URL
  const handleSelectTab = (
    tab: 'home' | 'explore' | 'plan' | 'results' | 'journey',
    category?: ExperienceCategory,
    query?: string
  ) => {
    // If explicit category is provided, set it; otherwise clear stale category selection
    if (category) {
      setPreselectedCategory(category);
    } else {
      setPreselectedCategory(undefined);
    }
    if (query !== undefined) {
      setExploreQuery(query);
    } else if (tab === 'explore' && !query) {
      setExploreQuery(undefined);
    }
    setActiveTab(tab);
    const targetPath = tab === 'home' ? '/' : `/${tab}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAFAFA] text-gray-900 selection:bg-[#1A73E8]/20 selection:text-[#1A73E8]">
      {/* Top Editorial Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        serverStatusText={serverStatus}
        hasActivePlan={!!planResponse}
      />

      {/* Main Page Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-12 sm:pb-16">
        {activeTab === 'home' && (
          <Home onNavigate={handleSelectTab} />
        )}

        {activeTab === 'explore' && (
          <Explore
            initialQuery={exploreQuery}
            initialCategory={preselectedCategory}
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
