import React, { useMemo } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Badge } from 'primereact/badge';
import { ProgressBar } from 'primereact/progressbar';
import { useTaskContext, type Task } from '../../contexts/TaskContext';

interface TaskListProps {
  onEditTask: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ onEditTask }) => {
  const { state, dispatch } = useTaskContext();
  const { 
    tasks, 
    viewMode, 
    filterStatus, 
    filterCategory, 
    filterPriority, 
    searchTerm, 
    sortBy,
    selectedTask 
  } = state;

  const filteredTasks = useMemo(() => {
    let filtered = tasks.filter(task => !task.archived);

    if (filterStatus !== 'all') {
      filtered = filtered.filter(task =>
        filterStatus === 'completed' ? task.completed : !task.completed
      );
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(task => task.category === filterCategory);
    }

    if (filterPriority !== 'all') {
      filtered = filtered.filter(task => task.priority === filterPriority);
    }

    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      } else if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    return filtered;
  }, [tasks, filterStatus, filterCategory, filterPriority, searchTerm, sortBy]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'info';
    }
  };

  const toggleTask = (id: number) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };

  const deleteTask = (id: number) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const archiveTask = (id: number) => {
    dispatch({ type: 'ARCHIVE_TASK', payload: id });
  };

  const selectTask = (task: Task) => {
    dispatch({ type: 'SET_SELECTED_TASK', payload: task });
  };

  const renderTaskCard = (task: Task) => {
    const completedSubtasks = task.subtasks.filter(st => st.completed).length;
    const totalSubtasks = task.subtasks.length;
    const progressValue = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

    return (
      <Card 
        key={task.id} 
        className={`cursor-pointer transition-all transition-duration-300 hover:shadow-4 mb-3
          ${task.completed ? 'opacity-70' : ''} 
          ${selectedTask?.id === task.id ? 'shadow-4 border-primary' : ''}`}
        onClick={() => selectTask(task)}
        style={{ 
          borderLeft: `4px solid ${
            task.priority === 'high' ? '#ef4444' : 
            task.priority === 'medium' ? '#f59e0b' : 
            '#10b981'
          }`
        }}
      >
        <div className="flex align-items-start gap-3">
          <Button
            icon={task.completed ? 'pi pi-check-circle' : 'pi pi-circle'}
            className={`p-button-rounded p-button-text ${
              task.completed ? 'p-button-success' : 'p-button-secondary'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              toggleTask(task.id);
            }}
          />
          
          <div className="flex-1">
            <h3 className={`text-lg font-semibold m-0 mb-2 ${
              task.completed ? 'line-through text-color-secondary' : 'text-color'
            }`}>
              {task.title}
            </h3>
            
            {task.description && (
              <p className="text-color-secondary text-sm m-0 mb-3 line-height-3">
                {task.description}
              </p>
            )}
            
            <div className="flex flex-wrap gap-2 align-items-center mb-2">
              <Badge 
                value={task.priority.toUpperCase()} 
                severity={getPriorityColor(task.priority)}
                className="text-xs"
              />
              
              <Badge 
                value={task.category} 
                severity="info"
                className="text-xs"
              />
              
              {task.dueDate && (
                <div className="flex align-items-center gap-1 text-color-secondary text-xs">
                  <i className="pi pi-calendar text-xs"></i>
                  <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                </div>
              )}
              
              {task.tags.map(tag => (
                <Badge 
                  key={tag} 
                  value={`#${tag}`} 
                  severity="secondary"
                  className="text-xs"
                />
              ))}
              
              {totalSubtasks > 0 && (
                <div className="flex align-items-center gap-1 text-color-secondary text-xs">
                  <span>{completedSubtasks}/{totalSubtasks} subtasks</span>
                </div>
              )}
            </div>
            
            {totalSubtasks > 0 && viewMode === 'grid' && (
              <ProgressBar 
                value={progressValue} 
                showValue={false} 
                style={{ height: '4px' }}
                className="mb-2"
              />
            )}
          </div>
          
          <div className="flex gap-1">
            <Button
              icon="pi pi-pencil"
              className="p-button-rounded p-button-text p-button-secondary"
              onClick={(e) => {
                e.stopPropagation();
                onEditTask(task);
              }}
              tooltip="Edit"
              tooltipOptions={{ position: 'top' }}
            />
            <Button
              icon="pi pi-folder"
              className="p-button-rounded p-button-text p-button-secondary"
              onClick={(e) => {
                e.stopPropagation();
                archiveTask(task.id);
              }}
              tooltip="Archive"
              tooltipOptions={{ position: 'top' }}
            />
            <Button
              icon="pi pi-trash"
              className="p-button-rounded p-button-text p-button-danger"
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(task.id);
              }}
              tooltip="Delete"
              tooltipOptions={{ position: 'top' }}
            />
          </div>
        </div>
      </Card>
    );
  };

  if (filteredTasks.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <i className="pi pi-check-circle text-6xl text-color-secondary"></i>
        </div>
        <h3 className="text-color-secondary mb-2">No tasks found</h3>
        <p className="text-color-secondary">Create your first task to get started</p>
      </div>
    );
  }

  return (
    <div className={viewMode === 'grid' ? 'grid' : ''}>
      {viewMode === 'grid' ? (
        filteredTasks.map(task => (
          <div key={task.id} className="col-12 md:col-6 lg:col-4">
            {renderTaskCard(task)}
          </div>
        ))
      ) : (
        filteredTasks.map(renderTaskCard)
      )}
    </div>
  );
};

export default TaskList;