import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { LineReveal } from "./Reveal";
import { NGN_PER_SAT, formatNgn } from "../phone/mockData";
import { IconSwap } from "../icons";

const presets = [5000, 50000, 250000, 1000000];

const BalanceFlip = () => {
  const [ngn, setNgn] = useState(250000);
  const [unit, setUnit] = useState("ngn");
  const sats = Math.round(ngn / NGN_PER_SAT);
  const btc = sats / 1e8;

  const primary = unit === "ngn" ? `₦${formatNgn(ngn)}` : `${sats.toLocaleString("en-US")}`;
  const primaryUnit = unit === "ngn" ? "" : "sats";
  const secondary = unit === "ngn" ? `${sats.toLocaleString("en-US")} sats · ${btc.toFixed(8)} BTC` : `₦${formatNgn(ngn)}`;

  return (
    <section className="section flip" id="features">
      <div className="container">
        <div className="flip__head">
          <Reveal>
            <span className="eyebrow">Naira-first</span>
          </Reveal>
          <LineReveal className="h2" lines={["Think in Naira.", "Save in sats."]} accentLast />
          <Reveal delay={0.1}>
            <p className="lead flip__lead">
              Your balance shows in Naira so you always know what you can spend. One tap reveals what
              you really hold: Bitcoin, down to the last satoshi.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="flip__stage">
          <button
            type="button"
            className="flip__display"
            onClick={() => setUnit((u) => (u === "ngn" ? "sats" : "ngn"))}
            aria-label={`Balance ${primary} ${primaryUnit}. Tap to switch units.`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={unit}
                className="flip__amount"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -40, filter: "blur(8px)" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {primary}
                {primaryUnit && <small> {primaryUnit}</small>}
              </motion.span>
            </AnimatePresence>
            <span className="flip__secondary">{secondary}</span>
            <span className="flip__hint">
              <IconSwap size={16} /> Tap to flip
            </span>
          </button>

          <div className="flip__controls">
            <div className="flip__toggle" role="group" aria-label="Display unit">
              <button type="button" className={unit === "ngn" ? "is-on" : ""} onClick={() => setUnit("ngn")}>
                ₦ Naira
              </button>
              <button type="button" className={unit === "sats" ? "is-on" : ""} onClick={() => setUnit("sats")}>
                ⚡ Sats
              </button>
            </div>

            <label className="flip__slider">
              <span className="sr-only">Amount in Naira</span>
              <input
                type="range"
                min="1000"
                max="1000000"
                step="1000"
                value={ngn}
                onChange={(e) => setNgn(Number(e.target.value))}
                style={{ "--p": `${((ngn - 1000) / 999000) * 100}%` }}
              />
            </label>

            <div className="flip__presets">
              {presets.map((p) => (
                <button key={p} type="button" className={p === ngn ? "is-on" : ""} onClick={() => setNgn(p)}>
                  ₦{p >= 1e6 ? `${p / 1e6}M` : `${p / 1000}k`}
                </button>
              ))}
            </div>
          </div>
          <p className="flip__disclaimer">Rates shown are illustrative. The app uses live market rates.</p>
        </Reveal>
      </div>
    </section>
  );
};

export default BalanceFlip;
