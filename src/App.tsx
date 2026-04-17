import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { View } from './types';
import { TopNav, BottomNav } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { WorkoutLibrary } from './components/WorkoutLibrary';
import { ActivityTracking } from './components/ActivityTracking';
import { SocialFeed } from './components/SocialFeed';
import { Profile } from './components/Profile';
import { JarvisAssistant } from './components/JarvisAssistant';

export default function App() {
  const [currentView, setView] = useState<View>('dash');

  const renderView = () => {
    switch (currentView) {
      case 'dash':
        return <Dashboard key="dash" />;
      case 'workouts':
        return <WorkoutLibrary key="workouts" />;
      case 'track':
        return <ActivityTracking key="track" />;
      case 'social':
        return <SocialFeed key="social" />;
      case 'profile':
        return <Profile key="profile" />;
      default:
        return <Dashboard key="dash" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary selection:text-on-primary">
      <TopNav />
      <main className="pt-20 pb-32 px-6 max-w-7xl mx-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>
      <BottomNav currentView={currentView} setView={setView} />
      <JarvisAssistant />
    </div>
  );
}
