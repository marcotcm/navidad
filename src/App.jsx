import { useApp } from './hooks/useApp';
import { AppProvider } from './context';
import { MainLayout } from './layouts/MainLayout';
import { AuthPage, HomePage } from './pages';

function AppContent() {
  const { user, isInitializing } = useApp();

  if (isInitializing) {
    return (
      <div className="app-loading">
        <span className="loading-badge">Cargando calendario...</span>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <MainLayout>
      <HomePage />
    </MainLayout>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
