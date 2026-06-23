# FraudShield AI - GenAI-Powered APK Threat Detection System

A comprehensive security analysis platform for Android APK files using advanced AI and machine learning techniques to detect fraudulent and malicious applications.

## 🎯 Features

### Core Analysis
- **APK Upload & Analysis**: Upload Android APK files for comprehensive security analysis
- **Risk Scoring**: AI-powered risk assessment with detailed scoring (0-100)
- **Permission Analysis**: Deep inspection of requested permissions and potential threats
- **Threat Classification**: Automatic categorization of threats (Critical, High, Medium, Low)
- **MITRE ATT&CK Mapping**: Map detected threats to MITRE ATT&CK framework

### Advanced Intelligence
- **Attack Story Generation**: AI-generated narrative of potential attack vectors
- **Impact Estimation**: Predict potential impact of detected threats
- **Response Planning**: Receive automated response recommendations
- **Compliance Checking**: Verify compliance with security standards

### User Interaction
- **AI Chat Assistant**: Interactive Q&A with security expert AI
- **PDF Reports**: Generate detailed PDF reports of analysis
- **Dashboard**: Real-time visualization of security metrics
- **Report History**: Track and review all previous analyses

## 🛠️ Tech Stack

### Backend
- **Framework**: Flask (Python)
- **Database**: MongoDB
- **AI/LLM**: Google Generative AI (Gemini)
- **APK Analysis**: Androguard
- **Report Generation**: ReportLab

### Frontend
- **Framework**: React 18+ (Vite)
- **Styling**: Custom CSS with modern design
- **HTTP Client**: Axios
- **State Management**: React Hooks

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB Atlas account (free tier available)
- Google Generative AI API key

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and Gemini API key
```

5. **Run backend server**
```bash
python app.py
```

The backend will start at `http://127.0.0.1:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables** (optional)
```bash
cp .env.example .env
# Default uses http://localhost:5000
```

4. **Run development server**
```bash
npm run dev
```

The frontend will typically start at `http://localhost:5173`

## 🚀 Quick Start

1. Start MongoDB Atlas (or local MongoDB)
2. Set up environment variables in `.env` files
3. Start backend: `cd backend && python app.py`
4. Start frontend: `cd frontend && npm run dev`
5. Open browser to `http://localhost:5173`
6. Upload an APK file to begin analysis

## 📱 Usage Guide

### Upload & Analyze APK
1. Navigate to **Upload** section
2. Drag and drop or click to select an APK file
3. Click **Analyze APK** button
4. Wait for analysis to complete

### View Results
- **Security Card**: Quick overview of risk level and score
- **Risk Gauge**: Visual representation of risk score
- **Permissions**: List of detected permissions
- **MITRE Mapping**: Threat mapping to MITRE ATT&CK framework
- **Threat Analysis**: AI-generated threat assessment

### Chat with AI Analyst
1. After analysis, go to **Chat** section
2. Ask questions about the APK
3. Get instant responses from security expert AI

### Generate Reports
1. In **Upload** section, click **Download PDF Report**
2. PDF with full analysis will be generated

### View Report History
1. Navigate to **Reports** section
2. Filter by risk level
3. Click report to view details

## 🏗️ Project Structure

```
.
├── backend/
│   ├── app.py                 # Flask application entry point
│   ├── db.py                  # MongoDB connection
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example           # Environment variables template
│   ├── models/
│   │   └── analysis_model.py  # Database models
│   ├── routes/
│   │   ├── apk_routes.py      # APK analysis endpoints
│   │   ├── chat_routes.py     # Chat endpoints
│   │   └── intelligence_routes.py  # Intelligence endpoints
│   └── services/
│       ├── apk_analyzer.py    # APK analysis logic
│       ├── risk_engine.py     # Risk calculation
│       ├── threat_classifier.py # Threat classification
│       ├── ai_service.py      # AI/Gemini integration
│       ├── mitre_mapper.py    # MITRE ATT&CK mapping
│       ├── pdf_generator.py   # PDF report generation
│       ├── attack_story.py    # Attack narrative generation
│       ├── impact_estimator.py # Impact prediction
│       ├── response_advisor.py # Response recommendations
│       └── compliance_checker.py # Compliance validation
├── frontend/
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── App.jsx            # Main app component
│   │   ├── App.css            # Global styles
│   │   ├── main.jsx           # React entry point
│   │   ├── index.css          # Base CSS
│   │   ├── services/
│   │   │   └── api.js         # API client
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   ├── UploadAPK.jsx
│   │   │   ├── UploadAPK.css
│   │   │   ├── ChatWithAPK.jsx
│   │   │   ├── ChatWithAPK.css
│   │   │   ├── Reports.jsx
│   │   │   └── Reports.css
│   │   └── components/
│   │       ├── Navbar.jsx
│   │       ├── Navbar.css
│   │       ├── UploadBox.jsx
│   │       ├── UploadBox.css
│   │       ├── RiskCard.jsx
│   │       ├── RiskCard.css
│   │       ├── RiskGauge.jsx
│   │       ├── ThreatChart.jsx
│   │       ├── ThreatTimeline.jsx
│   │       ├── MitrePanel.jsx
│   │       ├── AttackStory.jsx
│   │       ├── ImpactPanel.jsx
│   │       ├── ResponsePanel.jsx
│   │       ├── CompliancePanel.jsx
│   │       ├── DashboardCards.jsx
│   │       └── HistoryTable.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
├── README.md
└── .gitignore
```

## 🔐 Security & Best Practices

### Environment Variables
- Never commit `.env` files to version control
- Use `.env.example` as template
- Keep API keys and credentials secure
- Use different credentials for dev/staging/production

### CORS Configuration
- Backend is configured for localhost origins
- Update `CORS` in `app.py` for production

### API Security
- Input validation on file uploads
- File size limits (500MB max)
- APK file type validation
- Error handling with sanitized messages

### Data Storage
- MongoDB for persistent storage
- Temporary file cleanup after analysis
- Secure API key handling

## 📊 API Endpoints

### APK Analysis
- `POST /upload` - Upload and analyze APK
- `GET /reports` - Fetch all analysis reports
- `POST /generate-pdf` - Generate PDF report

### Chat
- `POST /chat` - Send message to AI analyst

### Intelligence
- `POST /intelligence` - Get advanced intelligence analysis

### Health Check
- `GET /health` - Server health status
- `GET /` - API status

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Verify MongoDB URI in `.env`
- Check network access in MongoDB Atlas
- Ensure MongoDB cluster is running

**Gemini API Error**
- Verify API key in `.env`
- Check API quota at Google Cloud Console
- Ensure internet connection

**Port Already in Use**
- Change port in `app.py` (line 58)
- Or kill process on port 5000

### Frontend Issues

**API Connection Error**
- Verify backend is running on `http://localhost:5000`
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

**Blank Page/No Content**
- Clear browser cache
- Check browser console for errors
- Verify Node modules installed: `npm install`

## 📝 Environment Variables

### Backend (`.env`)
```
MONGO_URI=<your-mongodb-uri>
GEMINI_API_KEY=<your-gemini-key>
FLASK_ENV=development
```

### Frontend (`.env`)
```
VITE_API_URL=http://localhost:5000
```

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

FraudShield AI is a security analysis tool for research and educational purposes. While it provides comprehensive APK analysis, it should not be the sole basis for security decisions. Always perform additional manual reviews and follow best practices for app security assessment.

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review API endpoint responses for error details

## 🔄 Version

**Current Version**: 1.0.0

---

**Last Updated**: June 2026

Build with ❤️ for Android Security
