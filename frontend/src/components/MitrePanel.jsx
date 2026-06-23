import './MitrePanel.css';

function MitrePanel({ techniques = [] }) {
  const displayTechs = Array.isArray(techniques) ? techniques.slice(0, 6) : [];

  return (
    <div className="mitre-panel">
      {displayTechs.length === 0 ? (
        <p className="no-data">No MITRE ATT&CK techniques mapped</p>
      ) : (
        <div className="techniques-grid">
          {displayTechs.map((tech, idx) => (
            <div key={idx} className="technique-card">
              <div className="technique-id">{tech.id || `T${idx.toString().padStart(4, '0')}`}</div>
              <div className="technique-name">{tech.name || `Technique ${idx + 1}`}</div>
              <div className="technique-tactics">{tech.tactics || 'Unknown'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MitrePanel;
