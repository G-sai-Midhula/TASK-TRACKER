import { CheckCircle2, Clock, AlertCircle, ListTodo } from 'lucide-react';

const ProgressCards = ({ stats }) => {
  const cards = [
    {
      icon: ListTodo,
      label: 'Total Tasks',
      value: stats?.total || 0,
      color: 'primary',
      trend: null
    },
    {
      icon: CheckCircle2,
      label: 'Completed',
      value: stats?.completed || 0,
      color: 'success',
      trend: { value: '+12%', type: 'up' }
    },
    {
      icon: Clock,
      label: 'In Progress',
      value: stats?.inProgress || 0,
      color: 'warning',
      trend: null
    },
    {
      icon: AlertCircle,
      label: 'Overdue',
      value: stats?.overdue || 0,
      color: 'danger',
      trend: stats?.overdue > 0 ? { value: 'Needs attention', type: 'down' } : null
    }
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, index) => (
        <div key={index} className="stat-card">
          <div className="stat-card-header">
            <div className={`stat-card-icon ${card.color}`}>
              <card.icon size={24} />
            </div>
          </div>
          <div className="stat-card-value">{card.value}</div>
          <div className="stat-card-label">{card.label}</div>
          {card.trend && (
            <span className={`stat-card-trend ${card.trend.type}`}>
              {card.trend.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressCards;
