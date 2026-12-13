import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PhoneFrame from "../phone/PhoneFrame";
import { HomeScreen } from "../phone/screens";
import DownloadCta from "../site/DownloadCta";
import { LineReveal } from "./Reveal";
import { IconBolt, IconShield } from "../icons";

const float = (delay) => ({
  initial: { opacity: 0, y: 20, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => {
  const [showSats, setShowSats] = useState(false);
  const [paused, setPaused] = useState(false);

  // Gently flip the mockup balance between ₦ and sats until the visitor interacts.
  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setShowSats((v) => !v), 3200);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow" />
        <svg className="hero__orbits" viewBox="0 0 800 800">
          <circle cx="400" cy="400" r="180" />
          <circle cx="400" cy="400" r="270" />
          <circle cx="400" cy="400" r="360" />
        </svg>
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.span
            className="hero__badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <i /> Latest Android release out now
          </motion.span>

          <LineReveal as="h1" className="display hero__title" lines={["Bitcoin,", "in your", "hands."]} accentLast immediate />

          <motion.p
            className="lead hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            Sabi is a non-custodial Bitcoin and Lightning wallet built in Nigeria. See your balance in
            Naira, pay anyone in seconds, and keep full control of your keys.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <DownloadCta />
          </motion.div>
        </div>

        <div className="hero__visual">
          <motion.div {...float(0.2)} className="hero__phone">
            <PhoneFrame label="Sabi Wallet home screen showing a Naira balance">
              <HomeScreen
                showSats={showSats}
                onToggle={() => {
                  setPaused(true);
                  setShowSats((v) => !v);
                }}
              />
            </PhoneFrame>
          </motion.div>

          <motion.div {...float(0.7)} className="float-card hero__float hero__float--a">
            <span className="float-card__icon tone-green"><IconBolt /></span>
            <div>
              <strong>+₦12,500 received</strong>
              <span>Lightning · 0.6s</span>
            </div>
          </motion.div>

          <motion.div {...float(0.9)} className="float-card hero__float hero__float--b">
            <span className="float-card__icon tone-neutral"><IconShield /></span>
            <div>
              <strong>Keys on your device</strong>
              <span>100% self-custody</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
