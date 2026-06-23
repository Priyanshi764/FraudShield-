import { motion } from "framer-motion";

const locations = [
  { name: "USA", left: "18%", top: "38%", color: "#ff1744" },
  { name: "Brazil", left: "28%", top: "68%", color: "#ff1744" },
  { name: "UK", left: "48%", top: "28%", color: "#ff1744" },
  { name: "India", left: "66%", top: "48%", color: "#00E5FF" },
  { name: "China", left: "76%", top: "38%", color: "#ff1744" },
  { name: "Australia", left: "84%", top: "76%", color: "#ff1744" },
];

export default function ThreatMap() {
  return (
    <div
      style={{
        position: "relative",
        width: "700px",
        height: "400px",
        margin: "auto",
        borderRadius: "20px",
        overflow: "hidden",
        background:
          "linear-gradient(135deg,#081426,#0b1d36,#112b4d)",
        border: "1px solid rgba(0,229,255,.2)",
        boxShadow: "0 0 40px rgba(0,229,255,.15)",
      }}
    >
      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,229,255,.05) 1px, transparent 1px),linear-gradient(90deg, rgba(0,229,255,.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Title */}
      <h3
        style={{
          color: "#00E5FF",
          textAlign: "center",
          marginTop: "15px",
          fontFamily: "Orbitron",
          letterSpacing: "2px",
        }}
      >
        GLOBAL THREAT MAP
      </h3>

      {/* SVG Connection Lines */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
        }}
      >
        <line
          x1="130"
          y1="170"
          x2="470"
          y2="185"
          stroke="#00E5FF"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        <line
          x1="535"
          y1="150"
          x2="470"
          y2="185"
          stroke="#00E5FF"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        <line
          x1="340"
          y1="120"
          x2="470"
          y2="185"
          stroke="#00E5FF"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        <line
          x1="190"
          y1="260"
          x2="470"
          y2="185"
          stroke="#00E5FF"
          strokeWidth="2"
          strokeDasharray="8 8"
        />
      </svg>

      {/* Locations */}
      {locations.map((item, index) => (
        <motion.div
          key={index}
          animate={{
            scale: [1, 1.4, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            delay: index * 0.3,
          }}
          style={{
            position: "absolute",
            left: item.left,
            top: item.top,
            transform: "translate(-50%,-50%)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: item.color,
              boxShadow: `0 0 20px ${item.color}`,
            }}
          />

          <div
            style={{
              color: "white",
              fontSize: "12px",
              marginTop: "6px",
            }}
          >
            {item.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
}