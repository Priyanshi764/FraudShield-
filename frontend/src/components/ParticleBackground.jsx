import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function ParticleBackground() {

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -20
        },

        background: {
          color: "#020617"
        },

        particles: {
          number: { value: 42, density: { enable: true, area: 900 } },
          color: { value: ["#00E5FF", "#7CFFB2", "#9B7CFF"] },
          links: { enable: true, distance: 200, color: "#00E5FF", opacity: 0.18 },
          move: { enable: true, speed: 0.6, attract: { enable: false } },
          size: { value: { min: 1.5, max: 4 } },
          opacity: { value: { min: 0.18, max: 0.6 }, animation: { enable: true, speed: 0.6, minimumValue: 0.18 } }
        }
      }}
    />
  );
}