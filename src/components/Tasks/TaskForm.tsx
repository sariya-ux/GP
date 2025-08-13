import React, { useState, useEffect } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { Chip } from 'primereact/chip';
import { useTaskContext, type Task } from '../../contexts/TaskContext';

interface TaskFormProps {
  visible: boolean;
  onHide: () => void;
  editingTask?: Task | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ visible, onHide, editingTask }) => {
  const { state, dispatch } = useTaskContext();
  const { categories } = state;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Personal',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: null as Date | null,
    dueTime: '',
    tags: [] as string[],
    subtasks: [] as string[],
    recurring: 'none' as 'none' | 'daily' | 'weekly' | 'monthly',
    reminder: false
  });

  const [tagInput, setTagInput] = useState('');
  const [subtaskInput, setSubtaskInput] = useState('');

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        category: editingTask.category,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate ? new Date(editingTask.dueDate) : null,
        dueTime: editingTask.dueTime,
        tags: editingTask.tags,
        subtasks: editingTask.subtasks.map(st => st.text || st),
        recurring: editingTask.recurring,
        reminder: editingTask.reminder
      });
    } else {
      resetForm();
    }
  }, [editingTask, visible]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'Personal',
      priority: 'medium',
      dueDate: null,
      dueTime: '',
      tags: [],
      subtasks: [],
      recurring: 'none',
      reminder: false
    });
    setTagInput('');
    setSubtaskInput('');
  };

  const handleSubmit = () => {
    if (!formData.title.trim()) return;

    const taskData = {
      ...formData,
      dueDate: formData.dueDate ? formData.dueDate.toISOString().split('T')[0] : '',
      subtasks: formData.subtasks as any
    };

    if (editingTask) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: {
          id: editingTask.id,
          updates: {
            ...taskData,
            subtasks: formData.subtasks.map(st => ({
              id: Date.now() + Math.random(),
              text: st,
              completed: false
            }))
          }
        }
      });
    } else {
      dispatch({ type: 'ADD_TASK', payload: taskData });
    }

    onHide();
    resetForm();
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const addSubtask = () => {
    if (subtaskInput.trim()) {
      setFormData(prev => ({
        ...prev,
        subtasks: [...prev.subtasks, subtaskInput.trim()]
      }));
      setSubtaskInput('');
    }
  };

  const removeSubtask = (index: number) => {
    setFormData(prev => ({
      ...prev,
      subtasks: prev.subtasks.filter((_, i) => i !== index)
    }));
  };

  const priorityOptions = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' }
  ];

  const categoryOptions = categories.map(cat => ({ label: cat, value: cat }));

  const recurringOptions = [
    { label: 'None', value: 'none' },
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' }
  ];

  return (
    <Dialog
      header={editingTask ? 'Edit Task' : 'Create New Task'}
      visible={visible}
      onHide={onHide}
      className="w-11 lg:w-8"
      footer={
        <div className="flex gap-2">
          <Button
            label={editingTask ? 'Update Task' : 'Create Task'}
            icon="pi pi-check"
            onClick={handleSubmit}
            disabled={!formData.title.trim()}
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              border: 'none'
            }}
          />
          <Button
            label="Cancel"
            icon="pi pi-times"
            className="p-button-secondary"
            onClick={() => {
              onHide();
              resetForm();
            }}
          />
        </div>
      }
    >
      <div className="flex flex-column gap-4">
        <div className="field">
          <label htmlFor="title" className="block text-color-secondary font-medium mb-2">
            Title *
          </label>
          <InputText
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter task title..."
            className="w-full"
          />
        </div>

        <div className="field">
          <label htmlFor="description" className="block text-color-secondary font-medium mb-2">
            Description
          </label>
          <InputTextarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Add task description..."
            rows={3}
            className="w-full"
          />
        </div>

        <div className="grid">
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-2">Category</label>
            <Dropdown
              value={formData.category}
              options={categoryOptions}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.value }))}
              className="w-full"
            />
          </div>
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-2">Priority</label>
            <Dropdown
              value={formData.priority}
              options={priorityOptions}
              onChange={(e) => setFormData(prev => ({ ...prev, priority: e.value }))}
              className="w-full"
            />
          </div>
        </div>

        <div className="grid">
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-2">Due Date</label>
            <Calendar
              value={formData.dueDate}
              onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.value as Date }))}
              placeholder="Select date"
              className="w-full"
              showIcon
            />
          </div>
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-2">Due Time</label>
            <InputText
              type="time"
              value={formData.dueTime}
              onChange={(e) => setFormData(prev => ({ ...prev, dueTime: e.target.value }))}
              className="w-full"
            />
          </div>
        </div>

        <div className="field">
          <label className="block text-color-secondary font-medium mb-2">Tags</label>
          <div className="flex gap-2 mb-2">
            <InputText
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Add a tag..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
            <Button label="Add" icon="pi pi-plus" onClick={addTag} />
          </div>
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.tags.map(tag => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  removable
                  onRemove={() => removeTag(tag)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="field">
          <label className="block text-color-secondary font-medium mb-2">Subtasks</label>
          <div className="flex gap-2 mb-2">
            <InputText
              value={subtaskInput}
              onChange={(e) => setSubtaskInput(e.target.value)}
              placeholder="Add a subtask..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubtask())}
            />
            <Button label="Add" icon="pi pi-plus" onClick={addSubtask} />
          </div>
          {formData.subtasks.length > 0 && (
            <div className="flex flex-column gap-2">
              {formData.subtasks.map((subtask, index) => (
                <div key={index} className="flex justify-content-between align-items-center p-2 border-round bg-surface-100">
                  <span>{subtask}</span>
                  <Button
                    icon="pi pi-times"
                    className="p-button-rounded p-button-text p-button-sm"
                    onClick={() => removeSubtask(index)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid">
          <div className="col-6">
            <label className="block text-color-secondary font-medium mb-2">Recurring</label>
            <Dropdown
              value={formData.recurring}
              options={recurringOptions}
              onChange={(e) => setFormData(prev => ({ ...prev, recurring: e.value }))}
              className="w-full"
            />
          </div>
          <div className="col-6">
            <div className="field-checkbox mt-4">
              <Checkbox
                inputId="reminder"
                checked={formData.reminder}
                onChange={(e) => setFormData(prev => ({ ...prev, reminder: e.checked }))}
              />
              <label htmlFor="reminder" className="ml-2 text-color-secondary font-medium">
                Set Reminder
                <i className="pi pi-bell ml-2"></i>
              </label>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default TaskForm;