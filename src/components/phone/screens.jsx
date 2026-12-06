import { AnimatePresence, motion } from "framer-motion";
import {
  IconArrowDown,
  IconArrowUp,
  IconBell,
  IconBolt,
  IconCheck,
  IconEye,
  IconKey,
  IconLock,
  IconPhone,
  IconReceipt,
  IconRefresh,
  IconRepeat,
  IconScan,
  IconShield,
  IconWifi,
} from "../icons";

import { EXAMPLE_WORDS, formatNgn, toSats } from "./mockData";

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

const activity = [
  { icon: <IconArrowDown />, tone: "green", title: "From Musa", meta: "Lightning · 2:34 PM", amount: "+₦25,000" },
  { icon: <IconBolt />, tone: "orange", title: "Mama Put Kitchen", meta: "Lightning · 11:02 AM", amount: "−₦3,500" },
  { icon: <IconPhone />, tone: "purple", title: "MTN Airtime", meta: "Bills · Yesterday", amount: "−₦2,000" },
];

export const HomeScreen = ({ showSats = false, onToggle }) => {
  const balance = 1248500;
  return (
    <div className="ps ps-home">
      <div className="ps-row ps-home__top">
        <div className="ps-row ps-gap-8">
          <span className="ps-avatar">A</span>
          <div>
            <div className="ps-xs ps-dim">Good morning</div>
            <div className="ps-strong">Amina</div>
          </div>
        </div>
        <div className="ps-row ps-gap-8">
          <span className="ps-iconbtn"><IconScan /></span>
          <span className="ps-iconbtn"><IconBell /></span>
        </div>
      </div>

      <button type="button" className="ps-balance" onClick={onToggle} tabIndex={onToggle ? 0 : -1}>
        <div className="ps-row ps-balance__label">
          <span>Total balance</span>
          <IconEye />
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={showSats ? "sats" : "ngn"}
            className="ps-balance__amount"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {showSats ? (
              <>
                {toSats(balance)}
                <small> sats</small>
              </>
            ) : (
              <>
                <small>₦</small>
                {formatNgn(balance)}
                <small>.00</small>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="ps-balance__sub">
          {showSats ? `≈ ₦${formatNgn(balance)}` : `≈ ${toSats(balance)} sats`}
          <span className="ps-chip"><IconRefresh /> Tap to switch</span>
        </div>
      </button>

      <div className="ps-actions">
        {[
          { label: "Send", icon: <IconArrowUp />, primary: true },
          { label: "Receive", icon: <IconArrowDown /> },
          { label: "Scan", icon: <IconScan /> },
          { label: "Bills", icon: <IconReceipt /> },
        ].map((a) => (
          <div key={a.label} className="ps-action">
            <span className={`ps-action__icon ${a.primary ? "is-primary" : ""}`}>{a.icon}</span>
            <span>{a.label}</span>
          </div>
        ))}
      </div>

      <div className="ps-row ps-section-title">
        <span>Recent activity</span>
        <span className="ps-link">See all</span>
      </div>
      <div className="ps-list">
        {activity.map((t) => (
          <div key={t.title} className="ps-tx">
            <span className={`ps-tx__icon tone-${t.tone}`}>{t.icon}</span>
            <div className="ps-tx__body">
              <div className="ps-strong">{t.title}</div>
              <div className="ps-xs ps-dim">{t.meta}</div>
            </div>
            <span className={`ps-tx__amt ${t.amount.startsWith("+") ? "is-in" : ""}`}>{t.amount}</span>
          </div>
        ))}
      </div>

      <div className="ps-tabbar">
        {["Home", "Activity", "Bills", "Profile"].map((t, i) => (
          <span key={t} className={i === 0 ? "is-active" : ""}>
            <i />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Lightning success                                                   */
/* ------------------------------------------------------------------ */

export const LightningScreen = () => (
  <div className="ps ps-ln">
    <div className="ps-ln__hero">
      <div className="ps-ln__rings">
        <span />
        <span />
        <span />
      </div>
      <div className="ps-ln__badge">
        <IconBolt />
      </div>
    </div>
    <div className="ps-ln__title">Payment sent</div>
    <div className="ps-ln__amount">₦25,000</div>
    <div className="ps-dim ps-sm">{toSats(25000)} sats</div>

    <div className="ps-card ps-details">
      {[
        ["To", "Mama Put Kitchen"],
        ["Network", "Lightning ⚡"],
        ["Settled in", "0.8 seconds"],
        ["Network fee", "2 sats"],
      ].map(([k, v]) => (
        <div key={k} className="ps-row ps-details__row">
          <span className="ps-dim">{k}</span>
          <span className="ps-strong">{v}</span>
        </div>
      ))}
    </div>
    <div className="ps-btn">Done</div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Seed phrase backup — 4 steps                                        */
/* ------------------------------------------------------------------ */


const SeedHeader = ({ step, title }) => (
  <div className="ps-seed__head">
    <div className="ps-steps">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={i <= step ? "is-on" : ""} />
      ))}
    </div>
    <div className="ps-seed__title">{title}</div>
  </div>
);

const SeedGenerate = () => (
  <>
    <SeedHeader step={0} title="Creating your wallet" />
    <div className="ps-seed__center">
      <div className="ps-seed__keyorb">
        <IconKey />
      </div>
      <div className="ps-strong ps-md">Generating keys on this device</div>
      <div className="ps-progress"><i /></div>
      <div className="ps-dim ps-sm ps-center">Your private keys are created offline, on your phone, and never sent anywhere.</div>
    </div>
    <div className="ps-card ps-note">
      <IconLock /> <span>No account. No email. No KYC.</span>
    </div>
  </>
);

const SeedWrite = () => (
  <>
    <SeedHeader step={1} title="Write down your recovery phrase" />
    <div className="ps-dim ps-sm">Write these 12 words on paper, in order. Store them somewhere safe.</div>
    <div className="ps-words">
      {EXAMPLE_WORDS.map((w, i) => (
        <span key={w} className="ps-word">
          <em>{i + 1}</em>
          {w}
        </span>
      ))}
    </div>
    <div className="ps-warn">
      <IconShield />
      <span>Never share these words. Anyone who has them controls your Bitcoin.</span>
    </div>
    <div className="ps-btn">I&apos;ve written it down</div>
  </>
);

const SeedVerify = () => (
  <>
    <SeedHeader step={2} title="Confirm your phrase" />
    <div className="ps-dim ps-sm">Tap the correct word for each position.</div>
    <div className="ps-verify">
      {[
        [3, "orbit", true],
        [7, "piano", true],
        [11, "", false],
      ].map(([n, w, done]) => (
        <div key={n} className={`ps-verify__slot ${done ? "is-done" : "is-active"}`}>
          <em>Word #{n}</em>
          <span>{w || "Select…"}</span>
          {done && <IconCheck />}
        </div>
      ))}
    </div>
    <div className="ps-pool">
      {["summit", "anchor", "violet", "ribbon", "coral", "meadow"].map((w) => (
        <span key={w} className={w === "summit" ? "is-hint" : ""}>{w}</span>
      ))}
    </div>
    <div className="ps-btn is-muted">Confirm</div>
  </>
);

const SeedRestore = () => (
  <>
    <SeedHeader step={3} title="You're backed up" />
    <div className="ps-seed__center">
      <div className="ps-seed__keyorb is-done">
        <IconCheck />
      </div>
      <div className="ps-strong ps-md">Backup verified</div>
      <div className="ps-dim ps-sm ps-center">
        Lost your phone? Install Sabi on any device and restore with your 12 words.
      </div>
    </div>
    <div className="ps-card ps-restore">
      <div className="ps-row ps-gap-8">
        <span className="ps-tx__icon tone-green"><IconRepeat /></span>
        <div>
          <div className="ps-strong">Restore wallet</div>
          <div className="ps-xs ps-dim">Enter 12-word recovery phrase</div>
        </div>
      </div>
    </div>
    <div className="ps-btn">Go to wallet</div>
  </>
);

export const SeedScreen = ({ step = 1 }) => {
  const steps = [SeedGenerate, SeedWrite, SeedVerify, SeedRestore];
  const Step = steps[step] ?? SeedWrite;
  return (
    <div className="ps ps-seed">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          className="ps-seed__body"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.3 }}
        >
          <Step />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* VTU & Bills                                                         */
/* ------------------------------------------------------------------ */

export const BillsScreen = () => (
  <div className="ps ps-bills">
    <div className="ps-row ps-home__top">
      <div className="ps-h">Pay bills</div>
      <span className="ps-iconbtn"><IconReceipt /></span>
    </div>
    <div className="ps-tiles">
      {[
        ["Airtime", <IconPhone key="a" />, true],
        ["Data", <IconWifi key="d" />],
        ["Power", <IconBolt key="p" />],
        ["Cable TV", <IconReceipt key="c" />],
      ].map(([label, icon, on]) => (
        <div key={label} className={`ps-tile ${on ? "is-on" : ""}`}>
          {icon}
          <span>{label}</span>
        </div>
      ))}
    </div>
    <div className="ps-label">Network</div>
    <div className="ps-row ps-gap-8 ps-networks">
      {["MTN", "Airtel", "Glo", "9mobile"].map((n, i) => (
        <span key={n} className={`ps-pill ${i === 0 ? "is-on" : ""}`}>{n}</span>
      ))}
    </div>
    <div className="ps-label">Phone number</div>
    <div className="ps-input">0803 •••• 4521</div>
    <div className="ps-label">Amount</div>
    <div className="ps-amounts">
      {["₦500", "₦1,000", "₦2,000", "₦5,000"].map((a) => (
        <span key={a} className={a === "₦2,000" ? "is-on" : ""}>{a}</span>
      ))}
    </div>
    <div className="ps-card ps-row ps-summary">
      <span className="ps-dim">You pay</span>
      <span className="ps-strong">{toSats(2000)} sats</span>
    </div>
    <div className="ps-btn">Pay ₦2,000</div>
  </div>
);
