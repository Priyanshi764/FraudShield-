import { useState, useEffect } from 'react';
import DashboardCards from '../components/DashboardCards';
import ThreatChart from '../components/ThreatChart';
import HistoryTable from '../components/HistoryTable';
import RiskCard from '../components/RiskCard';
import './Dashboard.css';

function Dashboard({ analysisResult, onAnalysisSelect }) {
  const [stats, setStats] = useState({
    totalAnalyses: 0,
    criticalApps: 0,
    averageRiskScore: 0,
    permissionsDetected: 0
  });

  useEffect(() => {
    if (analysisResult) {
      setStats({
        totalAnalyses: 1,
        criticalApps: analysisResult.risk_level === 'Critical' ? 1 : 0,
        averageRiskScore: Math.round(analysisResult.risk_score),
        permissionsDetected: analysisResult.permissions?.length || 0
      });
    }
  }, [analysisResult]);

  return (
    <div className="dashboard-bg-wrapper">
      <video className="dashboard-bg-video" autoPlay loop muted playsInline preload="auto">
        <source src="/videos/dashboard-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="dashboard-bg-overlay" />

      <div className="dashboard-container">
        <h2>📊 Security Dashboard</h2>
        <p className="subtitle">Real-time APK threat analysis and monitoring</p>

        <DashboardCards stats={stats} />

        {analysisResult ? (
          <div className="dashboard-content">
            <div className="recent-analysis">
              <h3>Latest Analysis</h3>
              <RiskCard report={analysisResult} />
            </div>

            <div className="analysis-grid">
              <div className="chart-container">
                <h3>Threat Distribution</h3>
                <ThreatChart permissions={analysisResult.permissions} />
              </div>

              {analysisResult.permissions && (
                <div className="permissions-container">
                  <h3>Detected Permissions ({analysisResult.permissions.length})</h3>
                  <div className="permissions-list">
                    {analysisResult.permissions.slice(0, 10).map((perm, idx) => (
                      <div key={idx} className="permission-item">
                        <span className="permission-icon">🔐</span>
                        <span className="permission-name">{perm}</span>
                      </div>
                    ))}
                    {analysisResult.permissions.length > 10 && (
                      <div className="permission-item more">
                        <span className="permission-count">
                          +{analysisResult.permissions.length - 10} more permissions
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {analysisResult.risk_reasons && (
              <div className="risk-reasons-section">
                <h3>⚠️ Risk Factors</h3>
                <div className="reasons-list">
                  {analysisResult.risk_reasons.map((reason, idx) => (
                    <div key={idx} className="reason-item">
                      <span className="reason-icon">•</span>
                      <span className="reason-text">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="empty-dashboard">
            <p className="empty-icon">📱</p>
            <h3>No Analysis Results Yet</h3>
            <p>Upload an APK file from the Upload section to see analysis results here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
