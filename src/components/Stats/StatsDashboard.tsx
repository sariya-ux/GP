import React, { useMemo } from 'react';
import { Card } from 'primereact/card';
import { useTaskContext } from '../../contexts/TaskContext';

const StatsDashboard: React.FC = () => {
  const { state } = useTaskContext();
  const { tasks, categories } = state;

  const stats = useMemo(() => {
    const total = tasks.filter(t => !t.archived).length;
    const completed = tasks.filter(t => t.completed && !t.archived).length;
    const active = total - completed;
    const archived = tasks.filter(t => t.archived).length;
    const overdue = tasks.filter(t => 
      !t.completed && !t.archived && t.dueDate && new Date(t.dueDate) < new Date()
    ).length;

    const byCategory = categories.reduce((acc, cat) => {
      acc[cat] = tasks.filter(t => t.category === cat && !t.archived).length;
      return acc;
    }, {} as Record<string, number>);

    const byPriority = {
      high: tasks.filter(t => t.priority === 'high' && !t.archived).length,
      medium: tasks.filter(t => t.priority === 'medium' && !t.archived).length,
      low: tasks.filter(t => t.priority === 'low' && !t.archived).length
    };

    return { total, completed, active, archived, overdue, byCategory, byPriority };
  }, [tasks, categories]);

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.total,
      icon: 'pi pi-list',
      color: '#3b82f6'
    },
    {
      title: 'Active',
      value: stats.active,
      icon: 'pi pi-circle',
      color: '#f59e0b'
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: 'pi pi-check-circle',
      color: '#10b981'
    },
    {
      title: 'Overdue',
      value: stats.overdue,
      icon: 'pi pi-exclamation-circle',
      color: '#ef4444'
    },
    {
      title: 'Archived',
      value: stats.archived,
      icon: 'pi pi-folder',
      color: '#6b7280'
    }
  ];

  return (
    <div className="grid mb-4 fadein animation-duration-500">
      {statCards.map((stat, index) => (
        <div key={stat.title} className="col-12 md:col-6 lg:col" style={{ minWidth: '200px' }}>
          <Card className="h-full hover:shadow-4 transition-all transition-duration-300">
            <div className="flex justify-content-between align-items-center mb-2">
              <span className="text-color-secondary text-sm font-medium">{stat.title}</span>
              <i 
                className={stat.icon} 
                style={{ color: stat.color, fontSize: '1rem' }}
              ></i>
            </div>
            <div className="text-2xl font-bold text-color">{stat.value}</div>
          </Card>
        </div>
      ))}
    </div>
  );
};

export default StatsDashboard;