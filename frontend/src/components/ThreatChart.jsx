import './ThreatChart.css';

function ThreatChart({ permissions = [] }) {
  // Group permissions by category
  const categories = {
    'Camera': ['CAMERA'],
    'Location': ['ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION'],
    'Contacts': ['READ_CONTACTS', 'WRITE_CONTACTS'],
    'Calendar': ['READ_CALENDAR', 'WRITE_CALENDAR'],
    'SMS': ['READ_SMS', 'SEND_SMS', 'RECEIVE_SMS'],
    'Phone': ['READ_PHONE_STATE', 'CALL_PHONE'],
    'Storage': ['READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE'],
    'Microphone': ['RECORD_AUDIO'],
    'Other': []
  };

  const counts = {};
  Object.keys(categories).forEach(cat => {
    counts[cat] = permissions.filter(p => 
      categories[cat].some(perm => p.includes(perm))
    ).length;
  });

  // Add remaining to Other
  const categorized = new Set();
  Object.keys(categories).forEach(cat => {
    categories[cat].forEach(perm => {
      permissions.forEach(p => {
        if (p.includes(perm)) categorized.add(p);
      });
    });
  });
  counts['Other'] = permissions.length - Array.from(categorized).length;

  const maxCount = Math.max(...Object.values(counts), 1);

  return (
    <div className="threat-chart">
      {Object.entries(counts).map(([category, count]) => (
        <div key={category} className="chart-row">
          <div className="category-label">{category}</div>
          <div className="bar-container">
            <div 
              className="bar"
              style={{
                width: `${(count / maxCount) * 100}%`,
                backgroundColor: count > 0 ? '#3b82f6' : '#334155'
              }}
            >
              {count > 0 && <span className="bar-value">{count}</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ThreatChart;
