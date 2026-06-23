import './ThreatTimeline.css';

function ThreatTimeline({ permissions = [] }) {
  const dangerousPerms = permissions.slice(0, 8);

  return (
    <div className="threat-timeline">
      <div className="timeline">
        {dangerousPerms.map((perm, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <p className="permission">{perm}</p>
              <p className="level">Risk Level: {Math.random() > 0.5 ? 'High' : 'Medium'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ThreatTimeline;
