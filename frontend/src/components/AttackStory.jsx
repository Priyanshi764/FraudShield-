function AttackStory({ story }) {
  return (
    <div style={{ color: '#cbd5e1', lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
      <h4 style={{ color: '#60a5fa', margin: '0 0 1rem 0' }}>🎯 Attack Story</h4>
      {story}
    </div>
  );
}

export default AttackStory;
