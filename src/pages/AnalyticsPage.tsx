import React, { useMemo } from 'react';
import { Card } from 'primereact/card';
import { Chart } from 'primereact/chart';
import { Badge } from 'primereact/badge';
import { useTaskContext } from '../contexts/TaskContext';

const AnalyticsPage: React.FC = () => {
  const { state } = useTaskContext();
  const { tasks, categories } = state;

  const analytics = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000));
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const completedToday = tasks.filter(t => 
      t.completed && t.completedAt && new Date(t.completedAt) >= today
    ).length;

    const completedThisWeek = tasks.filter(t => 
      t.completed && t.completedAt && new Date(t.completedAt) >= thisWeek
    ).length;

    const completedThisMonth = tasks.filter(t => 
      t.completed && t.completedAt && new Date(t.completedAt) >= thisMonth
    ).length;

    const priorityStats = {
      high: tasks.filter(t => t.priority === 'high' && !t.archived).length,
      medium: tasks.filter(t => t.priority === 'medium' && !t.archived).length,
      low: tasks.filter(t => t.priority === 'low' && !t.archived).length
    };

    const categoryStats = categories.map(cat => ({
      name: cat,
      total: tasks.filter(t => t.category === cat && !t.archived).length,
      completed: tasks.filter(t => t.category === cat && t.completed && !t.archived).length,
      active: tasks.filter(t => t.category === cat && !t.completed && !t.archived).length
    }));

    const completionRate = tasks.length > 0 
      ? Math.round((tasks.filter(t => t.completed && !t.archived).length / tasks.filter(t => !t.archived).length) * 100)
      : 0;

    const overdueTasks = tasks.filter(t => 
      !t.completed && !t.archived && t.dueDate && new Date(t.dueDate) < now
    ).length;

    return {
      completedToday,
      completedThisWeek,
      completedThisMonth,
      priorityStats,
      categoryStats,
      completionRate,
      overdueTasks
    };
  }, [tasks, categories]);

  const priorityChartData = {
    labels: ['High Priority', 'Medium Priority', 'Low Priority'],
    datasets: [{
      data: [analytics.priorityStats.high, analytics.priorityStats.medium, analytics.priorityStats.low],
      backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
      hoverBackgroundColor: ['#dc2626', '#d97706', '#059669']
    }]
  };

  const categoryChartData = {
    labels: analytics.categoryStats.map(cat => cat.name),
    datasets: [
      {
        label: 'Total',
        backgroundColor: '#3b82f6',
        data: analytics.categoryStats.map(cat => cat.total)
      },
      {
        label: 'Completed',
        backgroundColor: '#10b981',
        data: analytics.categoryStats.map(cat => cat.completed)
      },
      {
        label: 'Active',
        backgroundColor: '#f59e0b',
        data: analytics.categoryStats.map(cat => cat.active)
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      }
    }
  };

  return (
    <div className="p-4">
      <Card className="mb-4">
        <div className="flex align-items-center gap-3 mb-0">
          <i className="pi pi-chart-bar text-3xl text-primary"></i>
          <div>
            <h1 className="text-2xl font-bold text-color m-0">Analytics</h1>
            <p className="text-color-secondary m-0">
              Track your productivity and task completion patterns
            </p>
          </div>
        </div>
      </Card>

      {/* Key Metrics */}
      <div className="grid mb-4">
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="h-full text-center">
            <div className="mb-2">
              <i className="pi pi-calendar-check text-4xl text-green-500"></i>
            </div>
            <div className="text-2xl font-bold text-color mb-1">{analytics.completedToday}</div>
            <div className="text-color-secondary text-sm">Completed Today</div>
          </Card>
        </div>
        
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="h-full text-center">
            <div className="mb-2">
              <i className="pi pi-chart-line text-4xl text-blue-500"></i>
            </div>
            <div className="text-2xl font-bold text-color mb-1">{analytics.completedThisWeek}</div>
            <div className="text-color-secondary text-sm">Completed This Week</div>
          </Card>
        </div>
        
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="h-full text-center">
            <div className="mb-2">
              <i className="pi pi-percentage text-4xl text-purple-500"></i>
            </div>
            <div className="text-2xl font-bold text-color mb-1">{analytics.completionRate}%</div>
            <div className="text-color-secondary text-sm">Completion Rate</div>
          </Card>
        </div>
        
        <div className="col-12 md:col-6 lg:col-3">
          <Card className="h-full text-center">
            <div className="mb-2">
              <i className="pi pi-exclamation-triangle text-4xl text-red-500"></i>
            </div>
            <div className="text-2xl font-bold text-color mb-1">{analytics.overdueTasks}</div>
            <div className="text-color-secondary text-sm">Overdue Tasks</div>
          </Card>
        </div>
      </div>

      {/* Charts */}
      <div className="grid">
        <div className="col-12 lg:col-6">
          <Card>
            <h3 className="text-lg font-semibold text-color mb-4">Tasks by Priority</h3>
            <div style={{ height: '300px' }}>
              <Chart type="doughnut" data={priorityChartData} options={chartOptions} />
            </div>
          </Card>
        </div>
        
        <div className="col-12 lg:col-6">
          <Card>
            <h3 className="text-lg font-semibold text-color mb-4">Tasks by Category</h3>
            <div style={{ height: '300px' }}>
              <Chart type="bar" data={categoryChartData} options={chartOptions} />
            </div>
          </Card>
        </div>
      </div>

      {/* Category Breakdown */}
      <Card className="mt-4">
        <h3 className="text-lg font-semibold text-color mb-4">Category Breakdown</h3>
        <div className="grid">
          {analytics.categoryStats.map(cat => (
            <div key={cat.name} className="col-12 md:col-6 lg:col-4 mb-3">
              <div className="border-round-lg p-3 bg-surface-50 h-full">
                <div className="flex justify-content-between align-items-center mb-3">
                  <h4 className="text-color font-medium m-0">{cat.name}</h4>
                  <Badge value={cat.total} severity="info" />
                </div>
                <div className="flex justify-content-between text-sm">
                  <div className="flex align-items-center gap-2">
                    <div className="w-1rem h-1rem border-round-sm bg-green-500"></div>
                    <span className="text-color-secondary">Completed: {cat.completed}</span>
                  </div>
                  <div className="flex align-items-center gap-2">
                    <div className="w-1rem h-1rem border-round-sm bg-yellow-500"></div>
                    <span className="text-color-secondary">Active: {cat.active}</span>
                  </div>
                </div>
                {cat.total > 0 && (
                  <div className="mt-3">
                    <div className="text-xs text-color-secondary mb-1">
                      Progress: {Math.round((cat.completed / cat.total) * 100)}%
                    </div>
                    <div className="w-full bg-surface-200 border-round-sm" style={{ height: '4px' }}>
                      <div 
                        className="bg-green-500 border-round-sm transition-all transition-duration-300" 
                        style={{ 
                          height: '100%',
                          width: `${(cat.completed / cat.total) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsPage;