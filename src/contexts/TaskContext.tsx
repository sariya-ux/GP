import React, { createContext, useContext, useReducer, useEffect } from 'react';

export interface Task {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  dueTime: string;
  tags: string[];
  subtasks: Array<{ id: number; text: string; completed: boolean }>;
  recurring: 'none' | 'daily' | 'weekly' | 'monthly';
  reminder: boolean;
  completed: boolean;
  archived: boolean;
  createdAt: string;
  completedAt: string | null;
}

export interface TaskState {
  tasks: Task[];
  categories: string[];
  darkMode: boolean;
  viewMode: 'list' | 'grid';
  filterStatus: 'all' | 'active' | 'completed';
  filterCategory: string;
  filterPriority: string;
  searchTerm: string;
  sortBy: 'date' | 'priority' | 'dueDate' | 'name';
  showStats: boolean;
  selectedTask: Task | null;
}

type TaskAction =
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id' | 'completed' | 'archived' | 'createdAt' | 'completedAt'> }
  | { type: 'UPDATE_TASK'; payload: { id: number; updates: Partial<Task> } }
  | { type: 'DELETE_TASK'; payload: number }
  | { type: 'TOGGLE_TASK'; payload: number }
  | { type: 'TOGGLE_SUBTASK'; payload: { taskId: number; subtaskId: number } }
  | { type: 'ARCHIVE_TASK'; payload: number }
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'SET_DARK_MODE'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'list' | 'grid' }
  | { type: 'SET_FILTER_STATUS'; payload: 'all' | 'active' | 'completed' }
  | { type: 'SET_FILTER_CATEGORY'; payload: string }
  | { type: 'SET_FILTER_PRIORITY'; payload: string }
  | { type: 'SET_SEARCH_TERM'; payload: string }
  | { type: 'SET_SORT_BY'; payload: 'date' | 'priority' | 'dueDate' | 'name' }
  | { type: 'SET_SHOW_STATS'; payload: boolean }
  | { type: 'SET_SELECTED_TASK'; payload: Task | null };

const initialState: TaskState = {
  tasks: [],
  categories: ['Personal', 'Work', 'Shopping', 'Health', 'Learning'],
  darkMode: false,
  viewMode: 'list',
  filterStatus: 'all',
  filterCategory: 'all',
  filterPriority: 'all',
  searchTerm: '',
  sortBy: 'date',
  showStats: false,
  selectedTask: null,
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'ADD_TASK':
      const newTask: Task = {
        ...action.payload,
        id: Date.now(),
        completed: false,
        archived: false,
        createdAt: new Date().toISOString(),
        completedAt: null,
        subtasks: action.payload.subtasks.map(st => ({
          id: Date.now() + Math.random(),
          text: typeof st === 'string' ? st : st.text,
          completed: false
        }))
      };
      return { ...state, tasks: [...state.tasks, newTask] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id 
            ? { ...task, ...action.payload.updates }
            : task
        )
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        selectedTask: state.selectedTask?.id === action.payload ? null : state.selectedTask
      };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? {
                ...task,
                completed: !task.completed,
                completedAt: !task.completed ? new Date().toISOString() : null
              }
            : task
        )
      };

    case 'TOGGLE_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? {
                ...task,
                subtasks: task.subtasks.map(st =>
                  st.id === action.payload.subtaskId
                    ? { ...st, completed: !st.completed }
                    : st
                )
              }
            : task
        )
      };

    case 'ARCHIVE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, archived: !task.archived }
            : task
        )
      };

    case 'SET_TASKS':
      return { ...state, tasks: action.payload };

    case 'SET_DARK_MODE':
      return { ...state, darkMode: action.payload };

    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };

    case 'SET_FILTER_STATUS':
      return { ...state, filterStatus: action.payload };

    case 'SET_FILTER_CATEGORY':
      return { ...state, filterCategory: action.payload };

    case 'SET_FILTER_PRIORITY':
      return { ...state, filterPriority: action.payload };

    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };

    case 'SET_SORT_BY':
      return { ...state, sortBy: action.payload };

    case 'SET_SHOW_STATS':
      return { ...state, showStats: action.payload };

    case 'SET_SELECTED_TASK':
      return { ...state, selectedTask: action.payload };

    default:
      return state;
  }
}

const TaskContext = createContext<{
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('advancedTodos');
    if (saved) {
      dispatch({ type: 'SET_TASKS', payload: JSON.parse(saved) });
    }
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      dispatch({ type: 'SET_DARK_MODE', payload: JSON.parse(savedDarkMode) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('advancedTodos', JSON.stringify(state.tasks));
  }, [state.tasks]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(state.darkMode));
  }, [state.darkMode]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};