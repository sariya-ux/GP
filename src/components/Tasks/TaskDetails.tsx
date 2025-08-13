import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Badge } from 'primereact/badge';
import { Divider } from 'primereact/divider';
import { useTaskContext, type Task } from '../../contexts/TaskContext';

interface TaskDetailsProps {
  onEditTask: (task: Task) => void;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ onEditTask }) => {
  const { state, dispatch } = useTaskContext();
  const { selectedTask } = state;

  if (!selectedTask) return null;

  const toggleTask = () => {
    dispatch({ type: 'TOGGLE_TASK', payload: selectedTask.id });
  };

  const deleteTask = () => {
    dispatch({ type: 'DELETE_TASK', payload: selectedTask.id });
  };

  const toggleSubtask = (subtaskId: number) => {
    dispatch({ 
      type: 'TOGGLE_SUBTASK', 
      payload: { taskId: selectedTask.id, subtaskId } 
    });
  };

  const closeDetails = () => {
    dispatch({ type: 'SET_SELECTED_TASK', payload: null });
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
    <Card className="h-full sticky" style={{ top: '2rem', maxHeight: 'calc(100vh - 4rem)', overflow: 'auto' }}>
      <div className="flex justify-content-between align-items-center mb-4">
        <h2 className="text-xl font-bold text-color m-0">Task Details</h2>
        <Button
          icon="pi pi-times"
          className="p-button-rounded p-button-text"
          onClick={closeDetails}
          tooltip="Close"
          tooltipOptions={{ position: 'left' }}
        />
      </div>

      <div className="mb-4">
        <h3 className={`text-lg font-semibold mb-2 ${
          selectedTask.completed ? 'line-through text-color-secondary' : 'text-color'
        }`}>
          {selectedTask.title}
        </h3>
        
        {selectedTask.description && (
          <p className="text-color-secondary line-height-3 mb-0">
            {selectedTask.description}
          </p>
        )}
      </div>

      <Divider />

      <div className="grid mb-4">
        <div className="col-6">
          <label className="block text-color-secondary font-medium mb-1 text-sm">Priority</label>
          <Badge 
            value={selectedTask.priority.toUpperCase()} 
            severity={getPriorityColor(selectedTask.priority)}
          />
        </div>
        
        <div className="col-6">
          <label className="block text-color-secondary font-medium mb-1 text-sm">Category</label>
          <Badge value={selectedTask.category} severity="info" />
        </div>
        
        {selectedTask.dueDate && (
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-1 text-sm">Due Date</label>
            <div className="flex align-items-center gap-2 text-color-secondary">
              <i className="pi pi-calendar text-sm"></i>
              <span>{new Date(selectedTask.dueDate).toLocaleDateString()}</span>
            </div>
          </div>
        )}
        
        {selectedTask.dueTime && (
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-1 text-sm">Due Time</label>
            <div className="flex align-items-center gap-2 text-color-secondary">
              <i className="pi pi-clock text-sm"></i>
              <span>{selectedTask.dueTime}</span>
            </div>
          </div>
        )}
      </div>

      {selectedTask.tags.length > 0 && (
        <>
          <div className="mb-4">
            <label className="block text-color-secondary font-medium mb-2 text-sm">Tags</label>
            <div className="flex flex-wrap gap-2">
              {selectedTask.tags.map(tag => (
                <Badge key={tag} value={`#${tag}`} severity="secondary" />
              ))}
            </div>
          </div>
          <Divider />
        </>
      )}

      {selectedTask.subtasks.length > 0 && (
        <>
          <div className="mb-4">
            <label className="block text-color-secondary font-medium mb-2 text-sm">Subtasks</label>
            <div className="flex flex-column gap-2">
              {selectedTask.subtasks.map(subtask => (
                <div key={subtask.id} className="flex align-items-center gap-2">
                  <Button
                    icon={subtask.completed ? 'pi pi-check-circle' : 'pi pi-circle'}
                    className={`p-button-rounded p-button-text p-button-sm ${
                      subtask.completed ? 'p-button-success' : 'p-button-secondary'
                    }`}
                    onClick={() => toggleSubtask(subtask.id)}
                  />
                  <span className={`text-sm ${
                    subtask.completed ? 'line-through text-color-secondary' : 'text-color'
                  }`}>
                    {subtask.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <Divider />
        </>
      )}

      <div className="mb-4">
        <div className="flex justify-content-between text-xs text-color-secondary">
          <span>Created: {new Date(selectedTask.createdAt).toLocaleDateString()}</span>
          {selectedTask.completedAt && (
            <span>Completed: {new Date(selectedTask.completedAt).toLocaleDateString()}</span>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          label={selectedTask.completed ? 'Mark Active' : 'Mark Complete'}
          icon={selectedTask.completed ? 'pi pi-undo' : 'pi pi-check'}
          className={`flex-1 ${
            selectedTask.completed ? 'p-button-warning' : 'p-button-success'
          }`}
          onClick={toggleTask}
        />
        <Button
          label="Edit"
          icon="pi pi-pencil"
          className="flex-1 p-button-info"
          onClick={() => onEditTask(selectedTask)}
        />
        <Button
          label="Delete"
          icon="pi pi-trash"
          className="flex-1 p-button-danger"
          onClick={deleteTask}
        />
      </div>
    </Card>
  );
};

export default TaskDetails;