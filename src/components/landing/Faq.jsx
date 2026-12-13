import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { APK_DOWNLOAD_URL } from "../../config/site";
import Reveal, { LineReveal } from "./Reveal";
import { IconPlus } from "../icons";

const faqs = [
  {
    q: "How do I get Sabi?",
    a: (
      <>
        Sabi is available now as an Android APK. Download the latest release from our{" "}
        <a href={APK_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">official GitHub Releases page</a>,
        open the file, and allow installation from your browser when Android asks. Google Play and App Store
        versions are coming soon.
      </>
    ),
  },
  {
    q: "Is it safe to install the APK?",
    a: "Only download Sabi from the official GitHub Releases page linked on this site. Never install a Sabi APK sent to you by someone else. The app is open source, so anyone can review exactly what it does.",
  },
  {
    q: "Is Sabi available on iPhone?",
    a: "Not yet. The iOS app is coming soon to the App Store. Android users can install the APK today.",
  },
  {
    q: "What does non-custodial mean?",
    a: "It means you hold the keys to your Bitcoin, not us. Sabi creates your wallet on your device and never has access to your funds. No one can freeze or move your money but you.",
  },
  {
    q: "Why do I need to back up my seed phrase?",
    a: "Your 12-word recovery phrase is the only way to restore your wallet if your phone is lost, stolen or damaged. Because Sabi is non-custodial, we cannot recover it for you. Write it on paper, keep it somewhere safe and offline, and never share it with anyone.",
  },
  {
    q: "What is ecash, and who holds it?",
    a: "Ecash (Cashu) is an optional, beta part of Sabi for small, private payments. Unlike the rest of your wallet, ecash is held by the mint that issued it, not by you or by Sabi. If a mint goes offline or shuts down, the ecash it issued can be lost. Keep small amounts and spread them across mints. You can hide Ecash in Settings if you don't want it.",
  },
  {
    q: "Do I need to verify my identity?",
    a: "No. Creating a Sabi wallet needs no account, email or ID.",
  },
];

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq" id="faq">
      <div className="container faq__inner">
        <div className="faq__head">
          <Reveal>
            <span className="eyebrow">FAQ</span>
          </Reveal>
          <LineReveal className="h2" lines={["Questions,", "answered."]} accentLast />
        </div>
        <div className="faq__list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04} className={`faq__item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <IconPlus />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
