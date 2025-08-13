import React from 'react';
import { Menubar } from 'primereact/menubar';
import { Badge } from 'primereact/badge';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTaskContext } from '../../contexts/TaskContext';

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = useTaskContext();
  const { tasks } = state;

  const activeTasks = tasks.filter(t => !t.completed && !t.archived).length;
  const completedTasks = tasks.filter(t => t.completed && !t.archived).length;
  const archivedTasks = tasks.filter(t => t.archived).length;
  const overdueTasks = tasks.filter(t => 
    !t.completed && !t.archived && t.dueDate && new Date(t.dueDate) < new Date()
  ).length;

  const items = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      command: () => navigate('/'),
      className: location.pathname === '/' ? 'p-menuitem-active' : ''
    },
    {
      label: 'Tasks',
      icon: 'pi pi-list',
      items: [
        {
          label: 'All Tasks',
          icon: 'pi pi-list',
          command: () => navigate('/tasks/all'),
          template: (item: any) => (
            <div className="flex align-items-center justify-content-between w-full p-2">
              <div className="flex align-items-center gap-2">
                <i className="pi pi-list"></i>
                <span>All Tasks</span>
              </div>
              <Badge value={tasks.filter(t => !t.archived).length} severity="info" />
            </div>
          )
        },
        {
          label: 'Active Tasks',
          icon: 'pi pi-circle',
          command: () => navigate('/tasks/active'),
          template: (item: any) => (
            <div className="flex align-items-center justify-content-between w-full p-2">
              <div className="flex align-items-center gap-2">
                <i className="pi pi-circle"></i>
                <span>Active Tasks</span>
              </div>
              <Badge value={activeTasks} severity="warning" />
            </div>
          )
        },
        {
          label: 'Completed Tasks',
          icon: 'pi pi-check-circle',
          command: () => navigate('/tasks/completed'),
          template: (item: any) => (
            <div className="flex align-items-center justify-content-between w-full p-2">
              <div className="flex align-items-center gap-2">
                <i className="pi pi-check-circle"></i>
                <span>Completed Tasks</span>
              </div>
              <Badge value={completedTasks} severity="success" />
            </div>
          )
        },
        {
          separator: true
        },
        {
          label: 'Overdue Tasks',
          icon: 'pi pi-exclamation-circle',
          command: () => navigate('/tasks/overdue'),
          template: (item: any) => (
            <div className="flex align-items-center justify-content-between w-full p-2">
              <div className="flex align-items-center gap-2">
                <i className="pi pi-exclamation-circle"></i>
                <span>Overdue Tasks</span>
              </div>
              {overdueTasks > 0 && <Badge value={overdueTasks} severity="danger" />}
            </div>
          )
        }
      ]
    },
    {
      label: 'Categories',
      icon: 'pi pi-tags',
      items: state.categories.map(category => ({
        label: category,
        icon: 'pi pi-tag',
        command: () => navigate(`/category/${category.toLowerCase()}`),
        template: (item: any) => {
          const categoryTasks = tasks.filter(t => t.category === category && !t.archived).length;
          return (
            <div className="flex align-items-center justify-content-between w-full p-2">
              <div className="flex align-items-center gap-2">
                <i className="pi pi-tag"></i>
                <span>{category}</span>
              </div>
              <Badge value={categoryTasks} />
            </div>
          );
        }
      }))
    },
    {
      label: 'Archive',
      icon: 'pi pi-folder',
      command: () => navigate('/archive'),
      template: (item: any) => (
        <div className="flex align-items-center gap-2">
          <i className="pi pi-folder"></i>
          <span>Archive</span>
          {archivedTasks > 0 && <Badge value={archivedTasks} severity="secondary" />}
        </div>
      )
    },
    {
      label: 'Analytics',
      icon: 'pi pi-chart-bar',
      command: () => navigate('/analytics')
    }
  ];

  const start = (
    <div className="flex align-items-center gap-2">
      <div 
        className="w-3rem h-3rem border-round-lg flex align-items-center justify-content-center cursor-pointer"
        style={{
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
        }}
        onClick={() => navigate('/')}
      >
        <i className="pi pi-check-circle text-white text-xl"></i>
      </div>
      <div>
        <div className="font-bold text-lg text-color">TaskMaster Pro</div>
      </div>
    </div>
  );

  return (
    <Menubar 
      model={items} 
      start={start}
      className="border-noround surface-card shadow-2 mb-4"
    />
  );
};

export default Navigation;