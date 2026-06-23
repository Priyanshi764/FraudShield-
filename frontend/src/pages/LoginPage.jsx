import { motion } from "framer-motion";
import { FaShieldAlt, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ThreatMap from "../components/ThreatMap";
import { useState } from "react";

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg,#020617,#081426,#0f172a,#111827)",
        display: "flex",
        flexDirection: "column",
        color: "white",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <header
        style={{
          height: "90px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 40px",
          borderBottom: "1px solid rgba(0,229,255,.08)",
          boxSizing: "border-box",
        }}
      >
        <div>
          <h1 style={{ fontSize: "42px", fontFamily: "Orbitron, sans-serif", color: "#00E5FF", margin: 0 }}>
            FRAUDSHIELD AI
          </h1>
          <p style={{ color: "#94a3b8", margin: "4px 0 0" }}>AI-Powered Malware Intelligence Platform</p>
        </div>

        <div>
          <span style={{ color: "#22c55e", fontWeight: "700" }}>🟢 SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ display: "flex", flex: 1, gap: "28px", padding: "30px", boxSizing: "border-box", alignItems: "center" }}>
        {/* Left: Large Map / Marketing */}
        <section
         style={{
  flex: 1,
  minWidth: 420,

  backgroundImage: `
    linear-gradient(
      rgba(2,6,23,0.75),
      rgba(2,6,23,0.75)
    ),
    url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoASNLWNYytQDxXgqNwUH4hLKyvx3fcJ4mDA&s")
  `,

  backgroundSize: "cover",      // Fill the entire container
  backgroundPosition: "center", // Keep image centered
  backgroundRepeat: "no-repeat",// Prevent tiling
  backgroundAttachment: "scroll",

  borderRadius: 20,
  padding: 20,
  border: "1px solid rgba(0,229,255,0.06)",
  backdropFilter: "blur(12px)",

  display: "flex",
  flexDirection: "column",
  gap: 16,
  boxSizing: "border-box",
  alignItems: "stretch",
}}
        >
          <div>
            <h2 style={{ margin: 0, color: "#00E5FF" }}>Global Threat Feed</h2>
            <p style={{ margin: "6px 0 0", color: "#94a3b8" }}>Realtime malware intelligence and attack surface visualization</p>
          </div>

          <div style={{ flex: 1, minHeight: "78vh", borderRadius: 12, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ThreatMap />
          </div>
        </section>

        {/* Right: Login Card */}
        <aside style={{ flex: 1, minWidth: 420, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.45 }}
            style={{ width: "100%" }}
          >
            <div style={{ perspective: 1200, width: "100%", height: "78vh" }}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  transformStyle: "preserve-3d",
                  transition: "transform 0.6s",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Front - Sign In */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 18,
                    padding: 32,
                    backgroundImage: 'linear-gradient(180deg, rgba(2,6,23,0.82), rgba(2,6,23,0.22)), url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPBjUYiyH8IMNRq_jqB6oWXiWP_Vv0lyJcHg&s")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backfaceVisibility: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    boxSizing: "border-box",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ textAlign: "center", marginBottom: 6 }}>
                    <FaShieldAlt size={64} color="#00E5FF" />
                    <h1 style={{ margin: "10px 0 4px" }}>Welcome Back</h1>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: 14 }}>Sign in to access the dashboard</p>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label style={{ color: "#94a3b8", fontSize: 13 }}>Email</label>
                    <input type="email" placeholder="you@company.com" style={inputStyle} />

                    <label style={{ color: "#94a3b8", fontSize: 13 }}>Password</label>
                    <input type="password" placeholder="Enter your password" style={inputStyle} />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                      <label style={{ display: "flex", alignItems: "center", gap: 8, color: "#94a3b8", fontSize: 13 }}>
                        <input type="checkbox" /> Remember me
                      </label>

                      <button onClick={() => navigate("/forgot")} style={{ background: "transparent", border: "none", color: "#8fa3b3", cursor: "pointer", fontSize: 13 }}>
                        Forgot?
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        onLogin?.();
                        navigate("/dashboard");
                      }}
                      style={{ ...buttonStyle, borderRadius: 12, padding: 14, fontSize: 16, background: "linear-gradient(90deg,#00E5FF,#00A3FF)", color: "#021022" }}
                    >
                      Sign In
                    </button>

                    <button style={{ ...googleButton }}>
                      <FaGoogle />
                      Continue with Google
                    </button>

                    <div style={{ textAlign: "center", marginTop: 12 }}>
                      <button
                        onClick={() => setFlipped(true)}
                        style={{
                          ...buttonStyle,
                          padding: "12px 18px",
                          fontSize: 26,
                          borderRadius: 12,
                          background: "rgb(255, 255, 255)",
                          color: "#02063a",
                          border: "1px solid rgba(255,255,255,0.08)",
                          cursor: "pointer",
                          width: "100%",
                          marginTop: 6,
                        }}
                      >
                        Create an account
                      </button>
                    </div>
                  </div>
                </div>

                {/* Back - Sign Up */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 18,
                    padding: 32,
                    backgroundImage: 'linear-gradient(180deg, rgba(2,6,23,0.82), rgba(2,6,23,0.22)), url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPBjUYiyH8IMNRq_jqB6oWXiWP_Vv0lyJcHg&s")',
                   backgroundSize: "cover",
                    border: "1px solid rgba(255,255,255,0.04)",
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    boxSizing: "border-box",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <h1 style={{ margin: "6px 0" }}>Create Account</h1>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: 14 }}>Join FraudShield AI</p>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <label style={{ color: "#94a3b8", fontSize: 13 }}>Full Name</label>
                    <input type="text" placeholder="Your name" style={inputStyle} />

                    <label style={{ color: "#94a3b8", fontSize: 13 }}>Email</label>
                    <input type="email" placeholder="you@company.com" style={inputStyle} />

                    <label style={{ color: "#94a3b8", fontSize: 13 }}>Password</label>
                    <input type="password" placeholder="Create a password" style={inputStyle} />

                    <label style={{ color: "#94a3b8", fontSize: 13 }}>Confirm Password</label>
                    <input type="password" placeholder="Confirm password" style={inputStyle} />

                    <button
                      onClick={() => {
                        setFlipped(false);
                        onLogin?.();
                        navigate("/dashboard");
                      }}
                      style={{ ...buttonStyle, borderRadius: 12, padding: 14, fontSize: 16, background: "linear-gradient(90deg,#00E5FF,#00A3FF)", color: "#021022" }}
                    >
                      Create Account
                    </button>

                    <div style={{ textAlign: "center" }}>
                      <button onClick={() => setFlipped(false)} style={{ background: "transparent", border: "none", color: "#cfeffd", cursor: "pointer" }}>
                        Already have an account? Sign in
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </aside>
      </main>

      {/* Footer Stats */}
      <footer style={{ height: 80, display: "flex", alignItems: "center", justifyContent: "space-around", borderTop: "1px solid rgba(0,229,255,.06)", background: "rgba(255,255,255,0.01)" }}>
        <div style={{ color: "#cfeffd" }}>🌐 Threat Feed</div>
        <div style={{ color: "#cfeffd" }}>🛡 APKs Scanned : 2547</div>
        <div style={{ color: "#cfeffd" }}>⚡ AI Accuracy : 99.3%</div>
        <div style={{ color: "#cfeffd" }}>🤖 Gemini : ONLINE</div>
        <div style={{ color: "#cfeffd" }}>🗄 MongoDB : CONNECTED</div>
      </footer>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  fontSize: "25px",
  marginTop: "6px",
  borderRadius: "12px",
  background: "#081426",
  border: "1px solid #1e3a5f",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  fontWeight: "900",
  border: "none",
  cursor: "pointer",
};

const googleButton = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  borderRadius: "10px",
  background: "#ffffff",
  border: "none",
  color: "#111827",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  fontWeight: "900",
  cursor: "pointer",
};

export default LoginPage;
