import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Badge } from 'primereact/badge';
import {type Task, useTaskContext} from '../contexts/TaskContext';
import TaskDetails from '../components/Tasks/TaskDetails';
import TaskForm from '../components/Tasks/TaskForm';

const ArchivePage: React.FC = () => {
  const { state, dispatch } = useTaskContext();
  const { tasks, selectedTask } = state;
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const archivedTasks = tasks.filter(task => task.archived);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  const unarchiveTask = (id: number) => {
    dispatch({ type: 'ARCHIVE_TASK', payload: id });
  };

  const deleteTask = (id: number) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const selectTask = (task: Task) => {
    dispatch({ type: 'SET_SELECTED_TASK', payload: task });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'info';
    }
  };

  return (
    <div className="p-4">
      <Card className="mb-4">
        <div className="flex align-items-center gap-3 mb-0">
          <i className="pi pi-folder text-3xl text-primary"></i>
          <div>
            <h1 className="text-2xl font-bold text-color m-0">Archive</h1>
            <p className="text-color-secondary m-0">
              Archived tasks ({archivedTasks.length} total)
            </p>
          </div>
        </div>
      </Card>

      <div className={`grid ${selectedTask ? '' : 'justify-content-center'}`}>
        <div className={selectedTask ? 'col-12 lg:col-8' : 'col-12'}>
          {archivedTasks.length === 0 ? (
            <div className="text-center py-8">
              <div className="mb-4">
                <i className="pi pi-folder text-6xl text-color-secondary"></i>
              </div>
              <h3 className="text-color-secondary mb-2">No archived tasks</h3>
              <p className="text-color-secondary">Tasks you archive will appear here</p>
            </div>
          ) : (
            <div className="flex flex-column gap-3">
              {archivedTasks.map(task => (
                <Card
                  key={task.id}
                  className={`cursor-pointer transition-all transition-duration-300 hover:shadow-4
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
                    <i className={`pi ${task.completed ? 'pi-check-circle' : 'pi-circle'} text-lg mt-1 ${
                      task.completed ? 'text-green-500' : 'text-color-secondary'
                    }`}></i>
                    
                    <div className="flex-1">
                      <div className="flex align-items-start justify-content-between mb-2">
                        <h3 className={`text-lg font-semibold m-0 ${
                          task.completed ? 'line-through text-color-secondary' : 'text-color'
                        }`}>
                          {task.title}
                        </h3>
                        <Badge 
                          value="ARCHIVED" 
                          severity="secondary" 
                          className="text-xs"
                        />
                      </div>
                      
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
                        
                        <div className="flex align-items-center gap-1 text-color-secondary text-xs">
                          <i className="pi pi-archive text-xs"></i>
                          <span>Archived: {new Date(task.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-1">
                      <Button
                        icon="pi pi-undo"
                        className="p-button-rounded p-button-text p-button-secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          unarchiveTask(task.id);
                        }}
                        tooltip="Restore"
                        tooltipOptions={{ position: 'top' }}
                      />
                      <Button
                        icon="pi pi-pencil"
                        className="p-button-rounded p-button-text p-button-secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditTask(task);
                        }}
                        tooltip="Edit"
                        tooltipOptions={{ position: 'top' }}
                      />
                      <Button
                        icon="pi pi-trash"
                        className="p-button-rounded p-button-text p-button-danger"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteTask(task.id);
                        }}
                        tooltip="Delete Permanently"
                        tooltipOptions={{ position: 'top' }}
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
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

export default ArchivePage;