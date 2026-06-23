function HistoryTable({ reports = [] }) {
  if (!reports || reports.length === 0) {
    return <p style={{ color: '#94a3b8', textAlign: 'center', padding: '2rem' }}>No history available</p>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        color: '#cbd5e1'
      }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #3b82f6' }}>
            <th style={{ padding: '1rem', textAlign: 'left', color: '#60a5fa' }}>App Name</th>
            <th style={{ padding: '1rem', textAlign: 'left', color: '#60a5fa' }}>Package</th>
            <th style={{ padding: '1rem', textAlign: 'left', color: '#60a5fa' }}>Risk Level</th>
            <th style={{ padding: '1rem', textAlign: 'left', color: '#60a5fa' }}>Score</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid rgba(59, 130, 246, 0.2)' }}>
              <td style={{ padding: '1rem' }}>{report.app_name}</td>
              <td style={{ padding: '1rem', fontSize: '0.85rem', fontFamily: 'monospace' }}>{report.package_name}</td>
              <td style={{ padding: '1rem' }}>{report.risk_level}</td>
              <td style={{ padding: '1rem' }}>{Math.round(report.risk_score)}/100</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HistoryTable;
