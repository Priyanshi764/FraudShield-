function ResponsePanel({ plan }) {
  return (
    <div style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
      <h4 style={{ color: '#60a5fa', margin: '0 0 1rem 0' }}>🛡️ Response Plan</h4>
      <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', margin: 0 }}>
        {typeof plan === 'string' ? plan : JSON.stringify(plan, null, 2)}
      </pre>
    </div>
  );
}

export default ResponsePanel;
