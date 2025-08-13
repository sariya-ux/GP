import React, { useState } from 'react';
import { useTaskContext } from '../contexts/TaskContext';
import Header from '../components/Header/Header';
import StatsDashboard from '../components/Stats/StatsDashboard';
import SearchFilters from '../components/Filters/SearchFilters';
import TaskList from '../components/Tasks/TaskList';
import TaskDetails from '../components/Tasks/TaskDetails';
import TaskForm from '../components/Tasks/TaskForm';

const Dashboard: React.FC = () => {
  const { state } = useTaskContext();
  const { showStats, selectedTask } = state;
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleEditTask = (task: any) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="p-4">
        {showStats && <StatsDashboard />}
        
        <SearchFilters onAddTask={handleAddTask} />
        
        <div className={`grid ${selectedTask ? '' : 'justify-content-center'}`}>
          <div className={selectedTask ? 'col-12 lg:col-8' : 'col-12'}>
            <TaskList onEditTask={handleEditTask} />
          </div>
          
          {selectedTask && (
            <div className="col-12 lg:col-4">
              <TaskDetails onEditTask={handleEditTask} />
            </div>
          )}
        </div>
      </div>

      <TaskForm
        visible={showTaskForm}
        onHide={handleCloseForm}
        editingTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;