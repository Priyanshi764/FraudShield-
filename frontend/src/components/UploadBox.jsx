import { useState, useRef } from 'react';
import './UploadBox.css';

function UploadBox({ onFileSelected, isLoading }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.name.endsWith('.apk')) {
        onFileSelected(file);
      } else {
        alert('Please select a valid APK file');
      }
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      onFileSelected(files[0]);
    }
  };

  return (
    <div
      className={`upload-box ${isDragging ? 'dragging' : ''} ${isLoading ? 'loading' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="upload-content">
        <div className="upload-icon">📱</div>
        <h3 className="upload-title">Drop your APK here</h3>
        <p className="upload-subtitle">or click to browse</p>
        <p className="upload-size-info">Max file size: 500MB</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".apk"
        onChange={handleFileChange}
        className="file-input"
        disabled={isLoading}
      />

      {isLoading && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>Analyzing APK...</p>
        </div>
      )}

      <button
        className="browse-button"
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
      >
        {isLoading ? 'Analyzing...' : 'Browse Files'}
      </button>
    </div>
  );
}

export default UploadBox;
