import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from 'primereact/card';
import { useTaskContext } from '../contexts/TaskContext';
import SearchFilters from '../components/Filters/SearchFilters';
import TaskList from '../components/Tasks/TaskList';
import TaskDetails from '../components/Tasks/TaskDetails';
import TaskForm from '../components/Tasks/TaskForm';

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const { state, dispatch } = useTaskContext();
  const { selectedTask } = state;
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const categoryName = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';

  useEffect(() => {
    if (categoryName) {
      dispatch({ type: 'SET_FILTER_CATEGORY', payload: categoryName });
    }
  }, [categoryName, dispatch]);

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
    <div className="p-4">
      <Card className="mb-4">
        <div className="flex align-items-center gap-3 mb-0">
          <i className="pi pi-tag text-3xl text-primary"></i>
          <div>
            <h1 className="text-2xl font-bold text-color m-0">{categoryName} Tasks</h1>
            <p className="text-color-secondary m-0">
              Tasks in the {categoryName.toLowerCase()} category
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

export default CategoryPage;