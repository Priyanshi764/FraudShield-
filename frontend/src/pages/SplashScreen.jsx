import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function SplashScreen({ onFinish }) {

  const title = "FRAUDSHIELD AI";

  const [text, setText] = useState("");

  const [message, setMessage] = useState("");

  useEffect(() => {

    let i = 0;

    const typing = setInterval(() => {

      setText(title.substring(0, i + 1));

      i++;

      if (i === title.length)
        clearInterval(typing);

    }, 120);

  }, []);

  useEffect(() => {

    setTimeout(() => {
      setMessage("Initializing Threat Intelligence...");
    }, 1800);

    setTimeout(() => {
      setMessage("Loading AI Engine...");
    }, 2500);

    setTimeout(() => {
      setMessage("Connecting Secure Environment...");
    }, 3200);

    setTimeout(() => {
      setMessage("ACCESS GRANTED");
    }, 3900);

    setTimeout(() => {
      onFinish();
    }, 5000);

  }, []);

  return (

    <div
      style={{
        height: "100vh",
        background: "#020617",
        color: "#00E5FF",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        overflow: "hidden"
      }}
    >

      <motion.h1

        initial={{ opacity: 0, scale: .8 }}

        animate={{ opacity: 1, scale: 1 }}

        transition={{ duration: 1 }}

        style={{
          fontFamily: "Orbitron",
          fontSize: "60px",
          letterSpacing: "8px"
        }}

      >

        {text}

      </motion.h1>

      <motion.h3

        initial={{ opacity: 0 }}

        animate={{ opacity: 1 }}

        transition={{ delay: 1 }}

        style={{
          color: "white",
          marginTop: 20,
          fontFamily: "Inter"
        }}

      >

        AI-Powered APK Threat Intelligence System

      </motion.h3>

      <motion.p

        animate={{ opacity: [0,1,0,1] }}

        transition={{ repeat: Infinity }}

        style={{
          marginTop: 60,
          color: "#00E5FF"
        }}

      >

        {message}

      </motion.p>

    </div>

  );

}

export default SplashScreen;