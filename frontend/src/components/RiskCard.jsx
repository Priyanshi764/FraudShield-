import './RiskCard.css';

function RiskCard({ report }) {
  if (!report) return null;

  const getRiskColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'critical':
        return '#ef4444';
      case 'high':
        return '#f97316';
      case 'medium':
        return '#eab308';
      case 'low':
        return '#22c55e';
      default:
        return '#6b7280';
    }
  };

  const getRiskIcon = (level) => {
    switch (level?.toLowerCase()) {
      case 'critical':
        return '🚨';
      case 'high':
        return '⚠️';
      case 'medium':
        return '⚡';
      case 'low':
        return '✅';
      default:
        return '❓';
    }
  };

  return (
    <div className="risk-card">
      <div className="risk-card-header">
        <h3 className="risk-card-title">Security Analysis</h3>
      </div>

      <div className="risk-card-body">
        <div className="risk-score-section">
          <div className="risk-level-badge" style={{ borderColor: getRiskColor(report.risk_level) }}>
            <span className="risk-icon">{getRiskIcon(report.risk_level)}</span>
            <div className="risk-level-text">
              <p className="risk-level-label">Risk Level</p>
              <p className="risk-level-value" style={{ color: getRiskColor(report.risk_level) }}>
                {report.risk_level || 'Unknown'}
              </p>
            </div>
          </div>

          <div className="risk-score-display">
            <div className="risk-score-circle" style={{
              background: `conic-gradient(${getRiskColor(report.risk_level)} 0% ${report.risk_score}%, rgba(59, 130, 246, 0.1) ${report.risk_score}% 100%)`
            }}>
              <div className="risk-score-inner">
                <span className="risk-score-text">{Math.round(report.risk_score)}</span>
              </div>
            </div>
            <p className="risk-score-label">Risk Score</p>
          </div>
        </div>

        <div className="app-info">
          <div className="info-item">
            <label>App Name</label>
            <p>{report.app_name || 'Unknown'}</p>
          </div>
          <div className="info-item">
            <label>Package Name</label>
            <p className="package-name">{report.package_name || 'Unknown'}</p>
          </div>
        </div>

        {report.risk_reasons && report.risk_reasons.length > 0 && (
          <div className="risk-reasons">
            <h4>Risk Factors</h4>
            <ul>
              {report.risk_reasons.slice(0, 5).map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>
        )}

        {report.permissions && report.permissions.length > 0 && (
          <div className="permissions-preview">
            <h4>Detected Permissions ({report.permissions.length})</h4>
            <div className="permissions-list">
              {report.permissions.slice(0, 8).map((perm, idx) => (
                <span key={idx} className="permission-tag">
                  {perm.split('.').pop()}
                </span>
              ))}
              {report.permissions.length > 8 && (
                <span className="permission-tag more">
                  +{report.permissions.length - 8} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RiskCard;
