function ImpactPanel({ impact }) {
  return (
    <div style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
      <h4 style={{ color: '#60a5fa', margin: '0 0 1rem 0' }}>⚡ Impact Estimate</h4>
      <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', margin: 0 }}>
        {typeof impact === 'string' ? impact : JSON.stringify(impact, null, 2)}
      </pre>
    </div>
  );
}

export default ImpactPanel;
