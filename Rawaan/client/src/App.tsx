import { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Plan } from './pages/Plan';
import { Results } from './pages/Results';
import { Journey } from './pages/Journey';
import { PlanResponse, PlanRequest, Itinerary, ExperienceCategory, Experience, JourneySession } from './types';
import { sanitizePlanTitle } from './utils/friendlyCopy';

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

  // Shared application state with localStorage persistence
  const [planResponse, setPlanResponse] = useState<PlanResponse | null>(() => {
    try {
      const saved = localStorage.getItem('rawaan_plan_response');
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (parsed?.options && Array.isArray(parsed.options)) {
        parsed.options.forEach((itin: Itinerary) => {
          if (itin?.title) itin.title = sanitizePlanTitle(itin.title);
        });
      }
      return parsed;
    } catch {
      return null;
    }
  });
  const [planRequest, setPlanRequest] = useState<PlanRequest | null>(() => {
    try {
      const saved = localStorage.getItem('rawaan_plan_request');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(() => {
    try {
      const saved = localStorage.getItem('rawaan_selected_itinerary');
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (parsed && parsed.title) {
        parsed.title = sanitizePlanTitle(parsed.title);
      }
      return parsed;
    } catch {
      return null;
    }
  });
  const [journeySession, setJourneySession] = useState<JourneySession | null>(() => {
    try {
      const saved = localStorage.getItem('rawaan_journey_session');
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (parsed?.itinerary?.title) {
        parsed.itinerary.title = sanitizePlanTitle(parsed.itinerary.title);
      }
      return parsed;
    } catch {
      return null;
    }
  });
  const [pinnedExperience, setPinnedExperience] = useState<Experience | null>(() => {
    try {
      const saved = localStorage.getItem('rawaan_pinned_experience');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [selectedExperiences, setSelectedExperiences] = useState<Experience[]>(() => {
    try {
      const saved = localStorage.getItem('rawaan_selected_experiences');
      if (saved) return JSON.parse(saved);
      const pinned = localStorage.getItem('rawaan_pinned_experience');
      return pinned ? [JSON.parse(pinned)] : [];
    } catch {
      return [];
    }
  });
  const [preselectedCategory, setPreselectedCategory] = useState<ExperienceCategory | undefined>(undefined);
  const [exploreQuery, setExploreQuery] = useState<string | undefined>(undefined);

  // Sync shared state to localStorage
  useEffect(() => {
    if (planResponse) {
      localStorage.setItem('rawaan_plan_response', JSON.stringify(planResponse));
    } else {
      localStorage.removeItem('rawaan_plan_response');
    }
  }, [planResponse]);

  useEffect(() => {
    if (planRequest) {
      localStorage.setItem('rawaan_plan_request', JSON.stringify(planRequest));
    } else {
      localStorage.removeItem('rawaan_plan_request');
    }
  }, [planRequest]);

  useEffect(() => {
    if (selectedItinerary) {
      localStorage.setItem('rawaan_selected_itinerary', JSON.stringify(selectedItinerary));
    } else {
      localStorage.removeItem('rawaan_selected_itinerary');
    }
  }, [selectedItinerary]);

  useEffect(() => {
    if (journeySession) {
      localStorage.setItem('rawaan_journey_session', JSON.stringify(journeySession));
    } else {
      localStorage.removeItem('rawaan_journey_session');
    }
  }, [journeySession]);

  useEffect(() => {
    if (selectedExperiences && selectedExperiences.length > 0) {
      localStorage.setItem('rawaan_selected_experiences', JSON.stringify(selectedExperiences));
    } else {
      localStorage.removeItem('rawaan_selected_experiences');
    }
  }, [selectedExperiences]);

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
    if (category !== undefined) {
      setPreselectedCategory(category);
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
        hasActiveJourney={!!journeySession}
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
            selectedExperiences={selectedExperiences}
            onToggleSelectExperience={(exp) => {
              setSelectedExperiences((prev) => {
                const exists = prev.some((e) => e.id === exp.id);
                if (exists) {
                  return prev.filter((e) => e.id !== exp.id);
                } else {
                  return [...prev, exp];
                }
              });
            }}
            onClearSelectedExperiences={() => setSelectedExperiences([])}
            onNavigateToPlan={() => handleSelectTab('plan')}
            onSelectExperienceForPlan={(exp) => {
              setSelectedExperiences((prev) => {
                if (!prev.some((e) => e.id === exp.id)) {
                  return [...prev, exp];
                }
                return prev;
              });
              setPinnedExperience(exp);
              setPreselectedCategory(exp.category);
              handleSelectTab('plan', exp.category);
            }}
          />
        )}

        {activeTab === 'plan' && (
          <Plan
            initialPlanRequest={planRequest}
            preselectedCategory={preselectedCategory}
            pinnedExperience={pinnedExperience}
            selectedExperiences={selectedExperiences}
            onToggleSelectExperience={(exp) => {
              setSelectedExperiences((prev) => {
                const exists = prev.some((e) => e.id === exp.id);
                if (exists) {
                  return prev.filter((e) => e.id !== exp.id);
                } else {
                  return [...prev, exp];
                }
              });
            }}
            onClearSelectedExperiences={() => setSelectedExperiences([])}
            onNavigateToExplore={() => handleSelectTab('explore')}
            onClearPinnedExperience={() => setPinnedExperience(null)}
            onPlanComplete={(res, req) => {
              if (res?.options && Array.isArray(res.options)) {
                res.options.forEach((itin) => {
                  if (itin?.title) itin.title = sanitizePlanTitle(itin.title);
                });
              }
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
              const cleanItinerary = {
                ...itinerary,
                allowBrt: itinerary.allowBrt ?? planRequest?.allowBrt ?? true,
                title: sanitizePlanTitle(itinerary.title)
              };
              const newSession: JourneySession = {
                sessionId: `session_${cleanItinerary.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                itinerary: cleanItinerary,
                currentStopIndex: 0,
                actualSpentSoFar: 0,
                startedAt: Date.now()
              };
              setJourneySession(newSession);
              setSelectedItinerary(cleanItinerary);
              handleSelectTab('journey');
            }}
            onBackToPlan={() => handleSelectTab('plan')}
            onUpdatePlanResponse={(updated) => {
              setPlanResponse(updated);
              try {
                localStorage.setItem('rawaan_plan_response', JSON.stringify(updated));
              } catch {}
            }}
          />
        )}

        {activeTab === 'journey' && (
          <Journey
            journeySession={journeySession}
            currentItinerary={selectedItinerary || planResponse?.options?.[0]}
            groupProfile={planRequest?.groupProfile}
            planRequest={planRequest}
            onPlanNewJourney={() => handleSelectTab('plan')}
            onUpdateJourneySession={(updated) => {
              if (updated.itinerary?.title) {
                updated.itinerary.title = sanitizePlanTitle(updated.itinerary.title);
              }
              setJourneySession(updated);
              if (updated.itinerary) {
                setSelectedItinerary(updated.itinerary);
              }
            }}
            onResetJourneySession={() => {
              if (journeySession) {
                setJourneySession({
                  ...journeySession,
                  currentStopIndex: 0,
                  actualSpentSoFar: 0
                });
              }
            }}
            onEndJourney={() => {
              setJourneySession(null);
              setSelectedItinerary(null);
              localStorage.removeItem('rawaan_journey_session');
              localStorage.removeItem('rawaan_selected_itinerary');
              handleSelectTab('plan');
            }}
            onItineraryUpdate={(revised) => {
              if (revised?.title) {
                revised.title = sanitizePlanTitle(revised.title);
              }
              setSelectedItinerary(revised);
            }}
          />
        )}
      </main>

      {/* Editorial Footer (Compact for Explore, Full for Home; omitted on Plan, Results, and Journey) */}
      {activeTab !== 'plan' && activeTab !== 'results' && activeTab !== 'journey' && (
        <Footer onNavigate={handleSelectTab} variant={activeTab === 'explore' ? 'compact' : 'full'} />
      )}
    </div>
  );
}
