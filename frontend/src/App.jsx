import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import UploadAPK from "./pages/UploadAPK";
import ChatWithAPK from "./pages/ChatWithAPK";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";

import SplashScreen from "./pages/SplashScreen";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

import "./App.css";

function App() {

  const [showSplash, setShowSplash] = useState(true);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [currentPage, setCurrentPage] = useState("Dashboard");

  const [analysisResult, setAnalysisResult] = useState(null);

  const [reports, setReports] = useState([]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAnalysisComplete = (result) => {

    setAnalysisResult(result);

    if (result && result.report_id) {

      setReports(prev => [result, ...prev]);

    }

  };

  const renderPage = () => {

    switch (currentPage) {

      case "Dashboard":

        return (
          <Dashboard
            analysisResult={analysisResult}
            onAnalysisSelect={setAnalysisResult}
          />
        );

      case "Upload":

        return (
          <UploadAPK
            onAnalysisComplete={handleAnalysisComplete}
          />
        );

      case "Chat":

        return (
          <ChatWithAPK
            analysisResult={analysisResult}
          />
        );

      case "Reports":

        return (
          <Reports
            reports={reports}
            onReportSelect={setAnalysisResult}
          />
        );

      default:

        return (
          <Dashboard
            analysisResult={analysisResult}
            onAnalysisSelect={setAnalysisResult}
          />
        );

    }

  };

  // Splash Screen

  if (showSplash) {

    return (

      <SplashScreen
        onFinish={() => setShowSplash(false)}
      />

    );

  }

  return (

    <Routes>

      {/* Landing Page */}

      <Route

        path="/"

        element={<LandingPage />}

      />

      {/* Login */}

      <Route

        path="/login"

        element={

          <LoginPage

            onLogin={() => setIsLoggedIn(true)}

          />

        }

      />

      {/* Main Application */}

      <Route

        path="/dashboard"

        element={

          isLoggedIn ?

            <div className="app">

              <Navbar

                currentPage={currentPage}

                onPageChange={handlePageChange}

              />

              <main className="app-main">

                <div className="app-container">

                  {renderPage()}

                </div>

              </main>

              <footer className="app-footer">

                <p>

                  © 2026 FraudShield AI.

                  All rights reserved.

                  | GenAI-Powered Security Analysis

                </p>

              </footer>

            </div>

            :

            <Navigate to="/login" />

        }

      />

      {/* Unknown Routes */}

      <Route

        path="*"

        element={<Navigate to="/" />}

      />

    </Routes>

  );

}

export default App;