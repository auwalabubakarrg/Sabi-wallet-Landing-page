import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import PhoneFrame from "../phone/PhoneFrame";
import { SeedScreen } from "../phone/screens";
import Reveal, { LineReveal } from "./Reveal";
import { IconKey, IconPencil, IconRepeat, IconShield } from "../icons";

const steps = [
  { icon: <IconKey />, title: "Generate", text: "Your keys are created offline, on your phone. They never touch our servers." },
  { icon: <IconPencil />, title: "Write it down", text: "Record your 12-word recovery phrase on paper, in order. Keep it offline." },
  { icon: <IconShield />, title: "Verify", text: "Confirm a few words so you know your backup is correct before you need it." },
  { icon: <IconRepeat />, title: "Restore anywhere", text: "New phone? Lost phone? Your 12 words bring your wallet back." },
];

const SeedBackup = () => {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20%" });

  useEffect(() => {
    if (!auto || !inView) return undefined;
    const id = setInterval(() => setActive((s) => (s + 1) % steps.length), 3600);
    return () => clearInterval(id);
  }, [auto, inView]);

  return (
    <section className="section seed" id="security" ref={ref}>
      <div className="seed__bg" aria-hidden="true" />
      <div className="container">
        <div className="seed__head">
          <Reveal>
            <span className="eyebrow">Seed phrase backup</span>
          </Reveal>
          <LineReveal className="h2" lines={["Twelve words.", "Total control."]} accentLast />
          <Reveal delay={0.1}>
            <p className="lead seed__lead">
              Your recovery phrase is the master key to your Bitcoin. Sabi walks you through backing it up
              properly, so your money is never tied to one phone, one company, or anyone&apos;s permission.
            </p>
          </Reveal>
        </div>

        <div className="seed__body">
          <ol className="seed__steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06}>
                <button
                  type="button"
                  className={`seed__step ${i === active ? "is-active" : ""}`}
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                  aria-pressed={i === active}
                >
                  <span className="seed__step-num">0{i + 1}</span>
                  <span className="seed__step-icon">{s.icon}</span>
                  <span className="seed__step-text">
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </span>
                  {i === active && auto && inView && <span className="seed__step-timer" key={`t${active}`} />}
                </button>
              </Reveal>
            ))}
          </ol>

          <Reveal className="seed__visual" y={40}>
            <div className="seed__halo" aria-hidden="true" />
            <PhoneFrame label="Sabi seed phrase backup flow">
              <SeedScreen step={active} />
            </PhoneFrame>
            <span className="seed__example-tag">Example phrase, for illustration only</span>
          </Reveal>
        </div>

        <Reveal className="seed__rules">
          <div>
            <strong>Write it on paper</strong>
            <span>Not in screenshots, notes apps or cloud storage.</span>
          </div>
          <div>
            <strong>Never share it</strong>
            <span>Sabi will never ask for your recovery phrase. Anyone who does is a scammer.</span>
          </div>
          <div>
            <strong>Only you can recover it</strong>
            <span>No one can reset it for you. That is what makes the wallet truly yours.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SeedBackup;
