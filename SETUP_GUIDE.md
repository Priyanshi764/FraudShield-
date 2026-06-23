# FraudShield AI - Complete Setup Guide

## 🚀 Prerequisites

Before starting, ensure you have:
- Python 3.8 or higher
- Node.js 16+ and npm
- MongoDB Atlas account (free tier)
- Google Generative AI API key

## 📋 Step-by-Step Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd fraudshield-ai
```

### Step 2: MongoDB Setup

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier
   - Create a new project
   - Create a new cluster (M0 free tier)
   - Wait for cluster to provision (5-10 minutes)

2. **Get Connection String**
   - In Atlas dashboard, click "Connect"
   - Choose "Drivers"
   - Select Python 3.6+
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<user>` with your database username

### Step 3: Google Generative AI Setup

1. **Get Gemini API Key**
   - Go to https://makersuite.google.com/app/apikey
   - Click "Create API key"
   - Copy the generated key

### Step 4: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# - Add MongoDB URI (from Step 2)
# - Add Gemini API Key (from Step 3)
# IMPORTANT: Do NOT commit .env file
```

**Contents of backend/.env:**
```
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/fraudshield?retryWrites=true&w=majority
GEMINI_API_KEY=your_gemini_api_key_here
FLASK_ENV=development
```

### Step 5: Backend Verification

```bash
# Still in backend directory
# Test if dependencies are installed correctly
python -c "import flask; import pymongo; import google.generativeai; print('All dependencies OK')"

# Test MongoDB connection
python test_mongo.py

# Run the backend server
python app.py
```

Expected output:
```
RUNNING APP.PY
 * Running on http://127.0.0.1:5000
 * Press CTRL+C to quit
```

### Step 6: Frontend Setup

```bash
# Open new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
cp .env.example .env
# Default is already configured for localhost:5000

# Start development server
npm run dev
```

Expected output:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 7: Access the Application

1. Open your browser to http://localhost:5173
2. You should see the FraudShield AI interface
3. Navigate to "Upload" section
4. Upload a test APK file

## ✅ Verification Checklist

- [ ] Backend running on `http://127.0.0.1:5000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] MongoDB connection successful
- [ ] Gemini API key verified
- [ ] Can upload APK files
- [ ] Analysis completes successfully
- [ ] Dashboard displays results
- [ ] Chat with AI works
- [ ] PDF download works
- [ ] Reports history loads

## 🐛 Troubleshooting

### Backend Issues

**Error: ModuleNotFoundError**
```bash
# Solution: Reinstall dependencies
pip install -r requirements.txt
```

**Error: Connection refused to MongoDB**
```
Check:
1. MongoDB URI is correct in .env
2. Network access is enabled in MongoDB Atlas
3. Database user password is correct
4. Connection string format is correct
```

**Error: Gemini API Error**
```
Check:
1. API key is correct in .env
2. API key has not been revoked
3. API quota is available
4. Internet connection is stable
```

**Error: Port 5000 already in use**
```bash
# Find process using port 5000
# macOS/Linux:
lsof -i :5000
# Windows:
netstat -ano | findstr :5000

# Kill process
kill <PID>  # or taskkill /PID <PID> on Windows
```

### Frontend Issues

**Error: Cannot find module**
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Error: API connection refused**
- Verify backend is running: `http://127.0.0.1:5000/health`
- Check `VITE_API_URL` in `.env`
- Check browser console for CORS errors

**Port 5173 already in use**
```bash
# Vite will automatically use next available port
# Check terminal output for actual port
```

### Application Issues

**No APK analysis results**
1. Check backend logs for errors
2. Verify MongoDB has `fraudshield` database created
3. Ensure APK file is valid
4. Check browser console for client-side errors

**PDF download fails**
1. Check backend `/generate-pdf` endpoint
2. Verify report data structure
3. Check for file permission issues

## 🔒 Security Notes

### Never Commit Sensitive Files
```bash
# Ensure these are in .gitignore:
.env
.env.local
backend/.env
frontend/.env
```

### Change Default Credentials
Before production:
1. Create new MongoDB user
2. Rotate Gemini API key
3. Use environment-specific configs
4. Enable HTTPS

### Update CORS for Production
In `backend/app.py`, update allowed origins:
```python
CORS(app, resources={
    r"/*": {
        "origins": ["https://yourdomain.com"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})
```

## 📦 Project Structure After Setup

```
fraudshield-ai/
├── backend/
│   ├── venv/                 # Virtual environment (created)
│   ├── uploads/              # APK files (created)
│   ├── .env                  # Credentials (created, not committed)
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── node_modules/         # Dependencies (created)
│   ├── dist/                 # Build output (after npm run build)
│   └── .env                  # Config (created, not committed)
└── README.md
```

## 🚢 Deployment

### For Development
- Keep both backend and frontend in development mode
- Use `python app.py` for backend
- Use `npm run dev` for frontend

### For Production
```bash
# Backend
export FLASK_ENV=production
python app.py

# Frontend
npm run build
# Deploy dist/ folder to static hosting
```

## 📞 Getting Help

If you encounter issues:
1. Check troubleshooting section above
2. Review backend logs: `http://127.0.0.1:5000/health`
3. Check browser console (F12)
4. Review application README.md

## ✨ Next Steps

After successful setup:
1. Upload a test APK
2. Explore all features
3. Check documentation
4. Test chat functionality
5. Generate a PDF report

---

**Enjoy FraudShield AI!** 🛡️
