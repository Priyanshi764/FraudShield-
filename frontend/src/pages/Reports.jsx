import { useState, useEffect } from 'react';
import { apkService, getErrorMessage } from '../services/api';
import HistoryTable from '../components/HistoryTable';
import RiskCard from '../components/RiskCard';
import './Reports.css';

function Reports({ reports: initialReports, onReportSelect }) {
  const [reports, setReports] = useState(initialReports || []);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterLevel, setFilterLevel] = useState('all');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apkService.getReports();
      setReports(response.data.reports || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleReportSelect = (report) => {
    setSelectedReport(report);
    onReportSelect(report);
  };

  const filteredReports = filterLevel === 'all'
    ? reports
    : reports.filter(r => r.risk_level === filterLevel);

  const getRiskLevelColor = (level) => {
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

  return (
    <div className="reports-container">
      <h2>📋 Analysis Reports</h2>
      <p className="subtitle">View and manage all APK analysis reports</p>

      {error && <div className="error-message">❌ {error}</div>}

      <div className="reports-toolbar">
        <div className="filter-group">
          <label>Filter by Risk Level:</label>
          <select
            className="filter-select"
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
          >
            <option value="all">All Reports</option>
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟠 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        <button
          className="button button-primary"
          onClick={fetchReports}
          disabled={isLoading}
        >
          {isLoading ? '⟳ Refreshing...' : '🔄 Refresh'}
        </button>
      </div>

      {isLoading && !selectedReport ? (
        <div className="loading">
          <div className="spinner-small"></div>
          <p>Loading reports...</p>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">📭</p>
          <h3>No Reports Found</h3>
          <p>No analysis reports match your current filter. Upload an APK to get started!</p>
        </div>
      ) : (
        <div className="reports-layout">
          <div className="reports-list">
            <h3>Recent Reports ({filteredReports.length})</h3>
            <div className="reports-table">
              {filteredReports.map((report, idx) => (
                <div
                  key={idx}
                  className={`report-row ${selectedReport?._id === report._id ? 'selected' : ''}`}
                  onClick={() => handleReportSelect(report)}
                >
                  <div className="report-row-content">
                    <div className="report-name">
                      <span className="report-app">{report.app_name || 'Unknown App'}</span>
                      <span className="report-package">{report.package_name}</span>
                    </div>
                    <div className="report-stats">
                      <span
                        className="risk-badge"
                        style={{ backgroundColor: getRiskLevelColor(report.risk_level) }}
                      >
                        {report.risk_level}
                      </span>
                      <span className="score-badge">{Math.round(report.risk_score)}/100</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedReport && (
            <div className="report-detail">
              <h3>Report Details</h3>
              <RiskCard report={selectedReport} />

              {selectedReport.permissions && (
                <div className="detail-section">
                  <h4>Permissions ({selectedReport.permissions.length})</h4>
                  <div className="permissions-grid">
                    {selectedReport.permissions.slice(0, 12).map((perm, idx) => (
                      <span key={idx} className="permission-item">
                        {perm.split('.').pop()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.threat_analysis && (
                <div className="detail-section">
                  <h4>Threat Analysis</h4>
                  <div className="threat-detail">
                    {selectedReport.threat_analysis}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Reports;
