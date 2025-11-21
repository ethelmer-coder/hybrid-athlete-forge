import React, { useState } from 'react';
import { Header } from './components/Header';
import { OnboardingForm } from './components/OnboardingForm';
import { Dashboard } from './components/Dashboard';
import { Progress } from './components/Progress';
import { UserProfile, WeeklyPlan, AppView } from './types';
import { generateWeeklyPlan } from './services/geminiService';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('dashboard');

  const handleProfileSubmit = async (profile: UserProfile) => {
    setUserProfile(profile);
    setLoading(true);
    setError(null);
    try {
      const generatedPlan = await generateWeeklyPlan(profile);
      setPlan(generatedPlan);
      setCurrentView('dashboard');
    } catch (err) {
      setError("Failed to generate workout plan. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlanUpdate = (updatedPlan: WeeklyPlan) => {
    setPlan(updatedPlan);
  };

  const renderContent = () => {
    if (!plan && !loading && !userProfile) {
       // Initial State: Onboarding
       return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
           {error && (
             <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg">
               {error}
             </div>
           )}
          <OnboardingForm onSubmit={handleProfileSubmit} isLoading={loading} />
        </div>
       );
    }

    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-emerald-400 animate-pulse">Designing your optimal hybrid schedule...</p>
        </div>
      );
    }

    // Main App Views
    switch (currentView) {
      case 'dashboard':
        return plan ? <Dashboard plan={plan} onUpdatePlan={handlePlanUpdate} /> : null;
      case 'progress':
        return <Progress />;
      case 'settings':
        return (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-400">
            <p>Settings module coming soon.</p>
          </div>
        );
      default:
        return plan ? <Dashboard plan={plan} onUpdatePlan={handlePlanUpdate} /> : null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>

      {/* Background decorative elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default App;