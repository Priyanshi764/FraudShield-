import './RiskGauge.css';

function RiskGauge({ score = 0 }) {
  const rotation = (score / 100) * 180 - 90;

  return (
    <div className="risk-gauge">
      <div className="gauge-container">
        <svg className="gauge-svg" viewBox="0 0 200 120">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <path
            className="gauge-background"
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(59, 130, 246, 0.2)"
            strokeWidth="10"
          />
          <path
            className="gauge-fill"
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="10"
            strokeDasharray={`${(score / 100) * 251.2} 251.2`}
          />
          <circle cx="100" cy="100" r="50" fill="linear-gradient(135deg, #1a2849, #0f172a)" />
        </svg>
        <div className="gauge-needle" style={{ transform: `rotate(${rotation}deg)` }}></div>
        <div className="gauge-center"></div>
      </div>
      <div className="gauge-labels">
        <span className="label-low">Low</span>
        <span className="label-medium">Medium</span>
        <span className="label-high">High</span>
      </div>
    </div>
  );
}

export default RiskGauge;
