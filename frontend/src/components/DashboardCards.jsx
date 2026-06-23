import './DashboardCards.css';

function DashboardCards({ stats }) {
  const cards = [
    {
      title: 'Total Analyses',
      value: stats.totalAnalyses || 0,
      icon: '📊',
      color: '#3b82f6'
    },
    {
      title: 'Critical Apps',
      value: stats.criticalApps || 0,
      icon: '🚨',
      color: '#ef4444'
    },
    {
      title: 'Avg Risk Score',
      value: stats.averageRiskScore || 0,
      icon: '📈',
      color: '#f97316'
    },
    {
      title: 'Permissions Found',
      value: stats.permissionsDetected || 0,
      icon: '🔐',
      color: '#eab308'
    }
  ];

  return (
    <div className="dashboard-cards">
      {cards.map((card, idx) => (
        <div key={idx} className="stat-card" style={{ borderTopColor: card.color }}>
          <div className="card-header">
            <span className="card-icon">{card.icon}</span>
            <h4>{card.title}</h4>
          </div>
          <div className="card-value">{card.value}</div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
