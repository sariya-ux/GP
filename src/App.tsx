import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { TaskProvider, useTaskContext } from './contexts/TaskContext';
import Navigation from './components/Navigation/Navigation';
import Dashboard from './pages/Dashboard';
import TasksPage from './pages/TasksPage';
import CategoryPage from './pages/CategoryPage';
import ArchivePage from './pages/ArchivePage';
import AnalyticsPage from './pages/AnalyticsPage';

import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';

// Theme switching utility
const switchTheme = (themeName: string) => {
  let themeElement = document.getElementById('theme-link') as HTMLLinkElement;
  
  if (!themeElement) {
    themeElement = document.createElement('link');
    themeElement.id = 'theme-link';
    themeElement.rel = 'stylesheet';
    themeElement.type = 'text/css';
    document.head.appendChild(themeElement);
  }
  
  themeElement.href = `https://unpkg.com/primereact/resources/themes/${themeName}/theme.css`;
};

const AppContent: React.FC = () => {
  const { state } = useTaskContext();
  const { darkMode } = state;

  useEffect(() => {
    const theme = darkMode ? 'lara-dark-cyan' : 'lara-light-cyan';
    switchTheme(theme);
    
    // Apply dark mode class for additional custom styling
    if (darkMode) {
      document.documentElement.classList.add('p-dark');
      document.body.classList.add('surface-900', 'text-color');
      document.body.classList.remove('surface-ground');
    } else {
      document.documentElement.classList.remove('p-dark');
      document.body.classList.remove('surface-900', 'text-color');
      document.body.classList.add('surface-ground');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <div className="container mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks/:status" element={<TasksPage />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/archive" element={<ArchivePage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  // Initialize with light theme on app load
  useEffect(() => {
    switchTheme('lara-light-cyan');
    document.body.classList.add('surface-ground');
  }, []);

  return (
    <PrimeReactProvider>
      <TaskProvider>
        <AppContent />
      </TaskProvider>
    </PrimeReactProvider>
  );
};

export default App;