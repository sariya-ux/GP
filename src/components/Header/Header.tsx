import React from 'react';
import { Button } from 'primereact/button';
import { useTaskContext } from '../../contexts/TaskContext';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';

const Header: React.FC = () => {
  const { state, dispatch } = useTaskContext();
  const { darkMode, showStats, viewMode } = state;

  const toggleDarkMode = () => {
    dispatch({ type: 'SET_DARK_MODE', payload: !darkMode });
  };

  const toggleStats = () => {
    dispatch({ type: 'SET_SHOW_STATS', payload: !showStats });
  };

  const toggleViewMode = () => {
    dispatch({ type: 'SET_VIEW_MODE', payload: viewMode === 'list' ? 'grid' : 'list' });
  };

  return (
    <div className="p-4 border-bottom-1 surface-border">
      <div className="flex justify-content-between align-items-center mb-3">
        <div className="flex align-items-center gap-3">
          <div 
            className="w-4rem h-4rem bg-primary border-round-lg flex align-items-center justify-content-center shadow-3"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
            }}
          >
            <i className="pi pi-check-circle text-white" style={{ fontSize: '1.5rem' }}></i>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-color m-0 mb-1">TaskMaster Pro</h1>
            <p className="text-color-secondary text-sm m-0">Organize your life, achieve your goals</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            icon="pi pi-chart-bar"
            className="p-button-rounded p-button-text"
            onClick={toggleStats}
            tooltip="Toggle Statistics"
            tooltipOptions={{ position: 'bottom' }}
          />
          <Button
            icon={viewMode === 'list' ? 'pi pi-th-large' : 'pi pi-list'}
            className="p-button-rounded p-button-text"
            onClick={toggleViewMode}
            tooltip="Toggle View Mode"
            tooltipOptions={{ position: 'bottom' }}
          />
          <Button
            icon={darkMode ? 'pi pi-sun' : 'pi pi-moon'}
            className="p-button-rounded p-button-text"
            onClick={toggleDarkMode}
            tooltip="Toggle Dark Mode"
            tooltipOptions={{ position: 'bottom' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;