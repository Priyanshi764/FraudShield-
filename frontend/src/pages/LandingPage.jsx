import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaShieldAlt } from "react-icons/fa";
import ParticleBackground from "../components/ParticleBackground";
import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

function LandingPage() {
  const navigate = useNavigate();

  const [showIntro, setShowIntro] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [typedTitle, setTypedTitle] = useState("");
  const [statusIndex, setStatusIndex] = useState(0);
  const [typedStatus, setTypedStatus] = useState("");
  const [speechPlayed, setSpeechPlayed] = useState(false);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14 } }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } }
  };

  useEffect(() => {
    const full = "FRAUDSHIELD AI";
    let i = 0;
    const t = setInterval(() => {
      setTypedTitle((s) => s + full[i]);
      i++;
      if (i >= full.length) clearInterval(t);
    }, 80);

    return () => clearInterval(t);

    
  }, []);

  useEffect(() => {

    
    if (typedTitle === "FRAUDSHIELD AI" && !speechPlayed) {
      const sentence = new SpeechSynthesisUtterance("Fraudshield AI");
      sentence.rate = 1;
      sentence.volume = 3;
      window.speechSynthesis.speak(sentence);
      setSpeechPlayed(true);
    }

    const statuses = [
      "Initializing Threat Intelligence...",
      "Loading AI Engine...",
      "Connecting Secure Environment...",
      "ACCESS GRANTED"
    ];

    // start after title completed
    if (typedTitle === "FRAUDSHIELD AI") {
      let idx = 0;

      const runStatus = () => {
        const text = statuses[idx];
        let j = 0;
        setTypedStatus("");
        const ti = setInterval(() => {
          setTypedStatus((s) => s + text[j]);
          j++;
          if (j >= text.length) {
            clearInterval(ti);
            idx++;
            setStatusIndex(idx);
            if (idx < statuses.length) {
              setTimeout(runStatus, 650);
            } else {
              // finished all statuses, fade out intro
              setTimeout(() => {
                setFadingOut(true);
                setTimeout(() => setShowIntro(false), 700);
              }, 700);
            }
          }
        }, 30);
      };

      setTimeout(runStatus, 500);
    }
  }, [typedTitle]);

  return (

    <div className="landing-root">

      {showIntro && (
        <motion.div className="intro-overlay" animate={{ opacity: fadingOut ? 0 : 1 }} transition={{ duration: 0.6 }}>
          <div className="intro-center">
            <div className="intro-title">{typedTitle}</div>
            <div className="intro-status">{typedStatus}</div>
          </div>
        </motion.div>
      )}

      <ParticleBackground />

      <div className="landing-container">

        <div className="decor">
          <div className="blob blob1" />
          <div className="blob blob2" />
        </div>

        <motion.div className="hero"
          variants={container}
          initial="hidden"
          animate="show"
        >

          <motion.div
            className="logo"
            variants={item}
            animate={{ rotate: 360, scale: [1, 1.03, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <FaShieldAlt size={88} color="#00E5FF" />
          </motion.div>

          <motion.h1 variants={item} className="hero-title">FRAUDSHIELD AI</motion.h1>

          <motion.h3 variants={item} className="hero-sub">AI-Powered Malware Intelligence Platform</motion.h3>

          <motion.p variants={item} className="hero-lead">Protecting Digital Banking from Fraudulent APKs using Static Analysis, Dynamic Analysis and Generative AI.</motion.p>

          <motion.button
            className="cta"
            variants={item}
            whileHover={{ scale: 1.04, boxShadow: "0 8px 40px rgba(0,229,255,0.18)" }}
            onClick={() => navigate("/login")}
          >
            Enter Platform
          </motion.button>

        </motion.div>

      </div>

    </div>

  );

}

export default LandingPage;