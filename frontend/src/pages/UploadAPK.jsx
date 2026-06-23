import { useState } from 'react';
import { apkService, getErrorMessage } from '../services/api';
import UploadBox from '../components/UploadBox';
import RiskCard from '../components/RiskCard';
import ThreatTimeline from '../components/ThreatTimeline';
import MitrePanel from '../components/MitrePanel';
import RiskGauge from '../components/RiskGauge';
import AttackStory from '../components/AttackStory';
import ImpactPanel from '../components/ImpactPanel';
import ResponsePanel from '../components/ResponsePanel';
import CompliancePanel from '../components/CompliancePanel';
import './UploadAPK.css';

function UploadAPK({ onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [intelligence, setIntelligence] = useState(null);
  const [showIntelligence, setShowIntelligence] = useState(false);

  const handleFileSelected = (selectedFile) => {
    setFile(selectedFile);
    setError(null);
  };

  const handleAnalyzeAPK = async () => {
    if (!file) {
      setError('Please select an APK file first');
      return;
    }

    setIsLoading(true);
    setError(null);
    setUploadProgress(0);

    try {
      const response = await apkService.uploadAPK(file, (event) => {
        const progress = Math.round((event.loaded * 100) / event.total);
        setUploadProgress(progress);
      });

      setResult(response.data);
      onAnalysisComplete(response.data);
      setFile(null);

      // Fetch intelligence data
      try {
        const { data } = await fetch('/intelligence', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(response.data),
        }).then(r => r.json());
        setIntelligence(data);
      } catch (err) {
        console.warn('Could not fetch intelligence data', err);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
  };

  const handleDownloadPDF = async () => {
    if (!result) return;

    try {
      const response = await apkService.generatePDF(result);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = `fraud_report_${result.package_name || 'analysis'}.pdf`;
      link.click();
    } catch (err) {
      setError('Failed to generate PDF: ' + getErrorMessage(err));
    }
  };

  return (
    <div className="upload-apk-container">
      <h2>📱 APK Analysis</h2>
      <p className="subtitle">Upload and analyze Android APK files for security threats</p>

      {error && <div className="error-message">❌ {error}</div>}

      {!result ? (
        <div className="upload-section">
          <UploadBox onFileSelected={handleFileSelected} isLoading={isLoading} />

          {file && (
            <div className="file-info">
              <p>📄 Selected: <strong>{file.name}</strong></p>
              <p>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          )}

          <button
            className="button button-primary analyze-btn"
            onClick={handleAnalyzeAPK}
            disabled={!file || isLoading}
          >
            {isLoading ? `Analyzing... ${uploadProgress}%` : '🔍 Analyze APK'}
          </button>
        </div>
      ) : (
        <div className="results-section">
          <div className="results-header">
            <h3>✅ Analysis Complete</h3>
            <button
              className="button button-secondary"
              onClick={() => {
                setResult(null);
                setFile(null);
                setIntelligence(null);
              }}
            >
              ↻ Analyze Another APK
            </button>
          </div>

          <RiskCard report={result} />

          <div className="results-grid">
            <div className="result-card">
              <h4>Risk Score Visualization</h4>
              <RiskGauge score={result.risk_score} />
            </div>

            <div className="result-card">
              <h4>Permissions Timeline</h4>
              <ThreatTimeline permissions={result.permissions} />
            </div>
          </div>

          {result.mitre_techniques && (
            <div className="result-card full-width">
              <h4>MITRE ATT&CK Mapping</h4>
              <MitrePanel techniques={result.mitre_techniques} />
            </div>
          )}

          {result.threat_analysis && (
            <div className="result-card full-width threat-analysis">
              <h4>🤖 AI Threat Analysis</h4>
              <div className="threat-text">
                {result.threat_analysis}
              </div>
            </div>
          )}

          {showIntelligence && intelligence && (
            <div className="intelligence-section">
              {intelligence.attack_story && (
                <div className="result-card full-width">
                  <AttackStory story={intelligence.attack_story} />
                </div>
              )}

              {intelligence.impact && (
                <div className="result-card full-width">
                  <ImpactPanel impact={intelligence.impact} />
                </div>
              )}

              {intelligence.response_plan && (
                <div className="result-card full-width">
                  <ResponsePanel plan={intelligence.response_plan} />
                </div>
              )}

              {intelligence.compliance && (
                <div className="result-card full-width">
                  <CompliancePanel compliance={intelligence.compliance} />
                </div>
              )}
            </div>
          )}

          <div className="action-buttons">
            <button
              className="button button-primary"
              onClick={handleDownloadPDF}
            >
              📥 Download PDF Report
            </button>

            {intelligence && (
              <button
                className="button button-secondary"
                onClick={() => setShowIntelligence(!showIntelligence)}
              >
                {showIntelligence ? '▼ Hide' : '▶ Show'} Advanced Intelligence
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadAPK;
