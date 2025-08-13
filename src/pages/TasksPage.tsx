import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from 'primereact/card';
import { useTaskContext } from '../contexts/TaskContext';
import SearchFilters from '../components/Filters/SearchFilters';
import TaskList from '../components/Tasks/TaskList';
import TaskDetails from '../components/Tasks/TaskDetails';
import TaskForm from '../components/Tasks/TaskForm';

const TasksPage: React.FC = () => {
  const { status } = useParams<{ status: string }>();
  const { state, dispatch } = useTaskContext();
  const { selectedTask } = state;
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    switch (status) {
      case 'active':
        dispatch({ type: 'SET_FILTER_STATUS', payload: 'active' });
        break;
      case 'completed':
        dispatch({ type: 'SET_FILTER_STATUS', payload: 'completed' });
        break;
      case 'overdue':
        dispatch({ type: 'SET_FILTER_STATUS', payload: 'active' });
        break;
      default:
        dispatch({ type: 'SET_FILTER_STATUS', payload: 'all' });
        break;
    }
  }, [status, dispatch]);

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

  const getPageTitle = () => {
    switch (status) {
      case 'active': return 'Active Tasks';
      case 'completed': return 'Completed Tasks';
      case 'overdue': return 'Overdue Tasks';
      default: return 'All Tasks';
    }
  };

  const getPageIcon = () => {
    switch (status) {
      case 'active': return 'pi pi-circle';
      case 'completed': return 'pi pi-check-circle';
      case 'overdue': return 'pi pi-exclamation-circle';
      default: return 'pi pi-list';
    }
  };

  return (
    <div className="p-4">
      <Card className="mb-4">
        <div className="flex align-items-center gap-3 mb-0">
          <i className={`${getPageIcon()} text-3xl text-primary`}></i>
          <div>
            <h1 className="text-2xl font-bold text-color m-0">{getPageTitle()}</h1>
            <p className="text-color-secondary m-0">
              {status === 'overdue' 
                ? 'Tasks that have passed their due date'
                : status === 'completed' 
                ? 'Successfully completed tasks'
                : status === 'active'
                ? 'Tasks that are currently active'
                : 'All your tasks in one place'
              }
            </p>
          </div>
        </div>
      </Card>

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

      <TaskForm
        visible={showTaskForm}
        onHide={handleCloseForm}
        editingTask={editingTask}
      />
    </div>
  );
};

export default TasksPage;