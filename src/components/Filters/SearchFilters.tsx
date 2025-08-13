import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { useTaskContext } from '../../contexts/TaskContext';

const SearchFilters: React.FC<{ onAddTask: () => void }> = ({ onAddTask }) => {
  const { state, dispatch } = useTaskContext();
  const { 
    categories, 
    searchTerm, 
    filterStatus, 
    filterCategory, 
    filterPriority, 
    sortBy 
  } = state;

  const statusOptions = [
    { label: 'All Status', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' }
  ];

  const categoryOptions = [
    { label: 'All Categories', value: 'all' },
    ...categories.map(cat => ({ label: cat, value: cat }))
  ];

  const priorityOptions = [
    { label: 'All Priorities', value: 'all' },
    { label: 'High', value: 'high' },
    { label: 'Medium', value: 'medium' },
    { label: 'Low', value: 'low' }
  ];

  const sortOptions = [
    { label: 'Sort by Date', value: 'date' },
    { label: 'Sort by Priority', value: 'priority' },
    { label: 'Sort by Due Date', value: 'dueDate' },
    { label: 'Sort by Name', value: 'name' }
  ];

  return (
    <>
      <Card className="mb-4">
        <div className="flex flex-column lg:flex-row gap-3 align-items-end">
          <div className="flex-1">
            <label className="block text-color-secondary font-medium mb-2 text-sm">
              Search Tasks
            </label>
            <span className="p-input-icon-left w-full">
              <i className="pi pi-search" />
              <InputText
                value={searchTerm}
                onChange={(e) => dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })}
                placeholder="Search tasks, tags, descriptions..."
                className="w-full"
              />
            </span>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <div>
              <label className="block text-color-secondary font-medium mb-2 text-sm">
                Status
              </label>
              <Dropdown
                value={filterStatus}
                options={statusOptions}
                onChange={(e) => dispatch({ type: 'SET_FILTER_STATUS', payload: e.value })}
                className="w-full"
                style={{ minWidth: '130px' }}
              />
            </div>
            
            <div>
              <label className="block text-color-secondary font-medium mb-2 text-sm">
                Category
              </label>
              <Dropdown
                value={filterCategory}
                options={categoryOptions}
                onChange={(e) => dispatch({ type: 'SET_FILTER_CATEGORY', payload: e.value })}
                className="w-full"
                style={{ minWidth: '150px' }}
              />
            </div>
            
            <div>
              <label className="block text-color-secondary font-medium mb-2 text-sm">
                Priority
              </label>
              <Dropdown
                value={filterPriority}
                options={priorityOptions}
                onChange={(e) => dispatch({ type: 'SET_FILTER_PRIORITY', payload: e.value })}
                className="w-full"
                style={{ minWidth: '130px' }}
              />
            </div>
            
            <div>
              <label className="block text-color-secondary font-medium mb-2 text-sm">
                Sort
              </label>
              <Dropdown
                value={sortBy}
                options={sortOptions}
                onChange={(e) => dispatch({ type: 'SET_SORT_BY', payload: e.value })}
                className="w-full"
                style={{ minWidth: '150px' }}
              />
            </div>
          </div>
        </div>
      </Card>

      <div className="mb-4">
        <Button
          label="Add New Task"
          icon="pi pi-plus"
          className="p-button-rounded"
          style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            border: 'none'
          }}
          onClick={onAddTask}
        />
      </div>
    </>
  );
};

export default SearchFilters;