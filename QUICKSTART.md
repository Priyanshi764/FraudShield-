# 🚀 FraudShield AI - Quick Start (5 Minutes)

## Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB Atlas account
- Google Generative AI key

## 1️⃣ Get Your Credentials (2 mins)

### MongoDB URI
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Create account → Create project → Create cluster (M0 free)
3. Click Connect → Drivers → Copy connection string
   Format: mongodb+srv://user:password@cluster.mongodb.net/
```

### Gemini API Key
```
1. Go to https://makersuite.google.com/app/apikey
2. Click "Create API key"
3. Copy the key
```

## 2️⃣ Setup Backend (2 mins)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

**Edit `backend/.env`:**
```
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/
GEMINI_API_KEY=your_key_here
```

**Run backend:**
```bash
python app.py
# Should show: Running on http://127.0.0.1:5000
```

## 3️⃣ Setup Frontend (1 min)

```bash
# Open NEW terminal
cd frontend

# Install & run
npm install
npm run dev
# Should show: Local: http://localhost:5173/
```

## ✨ You're Done!

Open browser → `http://localhost:5173`

### Try These Features:
1. **Upload** - Drag an APK file
2. **Dashboard** - View analysis results
3. **Chat** - Ask AI about the APK
4. **Reports** - See analysis history
5. **Download** - Get PDF report

## 🆘 Quick Fixes

**Backend won't start?**
```bash
# Check MongoDB URI in .env
# Check Gemini API key in .env
```

**Frontend blank?**
```bash
# Clear cache: Ctrl+Shift+R
# Check backend health: http://127.0.0.1:5000/health
```

**API connection error?**
- Ensure backend is running
- Check `http://127.0.0.1:5000/health` in browser

---

**For detailed setup, see `SETUP_GUIDE.md`**
