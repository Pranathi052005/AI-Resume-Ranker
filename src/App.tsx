import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { FeaturePage } from './components/FeaturePage';
import { SettingsModal } from './components/SettingsModal';
import type { User } from './services/db';

type AppRoute = 'landing' | 'auth' | 'dashboard' | 'feature';

function App() {
  const [route, setRoute] = useState<AppRoute>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // API settings
  const [apiKey, setApiKey] = useState<string>('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>('');

  // Load API key and current user session on mount
  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
    }

    const savedUser = localStorage.getItem('forge_current_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as User;
        setCurrentUser(parsed);
        setRoute('dashboard');
      } catch (e) {
        console.error('Failed to parse current user session', e);
      }
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('gemini_api_key', key);
    } else {
      localStorage.removeItem('gemini_api_key');
    }
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('forge_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('forge_current_user');
    setRoute('landing');
  };

  const handleSelectFeature = (featureId: string) => {
    setSelectedFeatureId(featureId);
    setRoute('feature');
  };

  // Router switch rendering
  const renderRoute = () => {
    switch (route) {
      case 'landing':
        return <LandingPage onNavigate={setRoute} />;
        
      case 'auth':
        return <AuthPage onNavigate={setRoute} onAuthSuccess={handleAuthSuccess} />;
        
      case 'dashboard':
        if (!currentUser) {
          setRoute('landing');
          return null;
        }
        return (
          <Dashboard
            user={currentUser}
            apiKey={apiKey}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onLogout={handleLogout}
            onSelectFeature={handleSelectFeature}
          />
        );
        
      case 'feature':
        if (!currentUser || !selectedFeatureId) {
          setRoute('landing');
          return null;
        }
        return (
          <FeaturePage
            user={currentUser}
            apiKey={apiKey}
            featureId={selectedFeatureId}
            onBackToDashboard={() => setRoute('dashboard')}
          />
        );
        
      default:
        return <LandingPage onNavigate={setRoute} />;
    }
  };

  return (
    <>
      {renderRoute()}
      
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        onSaveKey={handleSaveApiKey}
      />
    </>
  );
}

export default App;
