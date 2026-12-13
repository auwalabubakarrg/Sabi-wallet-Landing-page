import { AnimatePresence, motion } from "framer-motion";
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowUp,
  IconBank,
  IconBell,
  IconBitcoin,
  IconBolt,
  IconCheck,
  IconChevronRight,
  IconClock,
  IconClose,
  IconCoin,
  IconDollar,
  IconExport,
  IconEye,
  IconHome,
  IconInfo,
  IconKey,
  IconLock,
  IconMonitor,
  IconMore,
  IconPhone,
  IconPlus,
  IconProfile,
  IconReceipt,
  IconRefresh,
  IconRepeat,
  IconScan,
  IconShield,
  IconShop,
  IconWallet,
  IconWifi,
} from "../icons";

import { EXAMPLE_WORDS, formatNgn, toSats } from "./mockData";

/* Mockups follow the app's design system: #0F0F0F canvas, #1E1F24 cards,
   white primary pills, orange only on bitcoin amounts. */

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const Badge = ({ children }) => <span className="ps-badge">{children}</span>;

const TopBar = ({ title, right }) => (
  <div className="ps-row ps-topbar">
    <span className="ps-iconbtn"><IconArrowLeft /></span>
    <span className="ps-topbar__title">{title}</span>
    <span className="ps-topbar__right">{right}</span>
  </div>
);

const TabBar = () => (
  <div className="ps-tabbar">
    {[
      ["Home", <IconHome key="h" />],
      ["Wallet", <IconWallet key="w" />],
      ["Trade", <IconShop key="t" />],
      ["Profile", <IconProfile key="p" />],
    ].map(([label, icon], i) => (
      <span key={label} className={i === 0 ? "is-active" : ""}>
        {icon}
        {label}
      </span>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

const BALANCE_NGN = 1248500;

export const HomeScreen = ({ showSats = false, onToggle }) => (
  <div className="ps ps-home">
    <div className="ps-row">
      <div className="ps-row ps-gap-8">
        <span className="ps-avatar">A</span>
        <div>
          <div className="ps-xs ps-dim">Good morning</div>
          <div className="ps-strong">Amina</div>
        </div>
      </div>
      <span className="ps-iconbtn ps-iconbtn--badge" data-count="2"><IconBell /></span>
    </div>

    <button type="button" className="ps-balance" onClick={onToggle} tabIndex={onToggle ? 0 : -1}>
      <div className="ps-row ps-balance__label">
        <span className="ps-row ps-gap-4">Total balance <IconEye /></span>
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
              {toSats(BALANCE_NGN)}
              <small className="is-unit"> sats</small>
            </>
          ) : (
            <>
              <small>₦</small>
              {formatNgn(BALANCE_NGN)}
            </>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="ps-row ps-balance__sub">
        <span>{showSats ? `≈ ₦${formatNgn(BALANCE_NGN)}` : `≈ ${toSats(BALANCE_NGN)} sats`}</span>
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
        <span key={a.label} className={`ps-action ${a.primary ? "is-primary" : ""}`}>
          {a.icon}
          {a.label}
        </span>
      ))}
    </div>

    <div className="ps-section-title">Your wallets</div>
    <div className="ps-deck">
      <div className="ps-deck__strip ps-deck__strip--ecash">
        <span className="ps-row ps-gap-4"><IconCoin /> Cashu Ecash</span>
        <span className="ps-dim">2,500 sats</span>
      </div>
      <div className="ps-deck__strip ps-deck__strip--usdb">
        <span className="ps-row ps-gap-4"><IconDollar /> USDB Stable</span>
        <span className="ps-dim">$12.50</span>
      </div>
      <div className="ps-deck__front">
        <span className="ps-deck__btc"><IconBitcoin /></span>
        <div className="ps-deck__body">
          <div className="ps-strong">Bitcoin &amp; Lightning</div>
          <div className="ps-deck__amount">{toSats(1226000)} sats</div>
          <div className="ps-xs ps-dim">≈ ₦{formatNgn(1226000)}</div>
        </div>
        <IconChevronRight className="ps-dim" />
      </div>
    </div>

    <div className="ps-row ps-section-title">
      <span>Recent Transactions</span>
      <span className="ps-link">See All</span>
    </div>
    <div className="ps-list">
      {[
        { icon: <IconArrowDown />, tone: "green", title: "From Musa", meta: "Today, 2:34 PM", amount: `+${toSats(25000)} sats` },
        { icon: <IconArrowUp />, tone: "neutral", title: "Mama Put Kitchen", meta: "Today, 11:02 AM", amount: `−${toSats(3500)} sats` },
      ].map((t) => (
        <div key={t.title} className="ps-tx">
          <span className={`ps-tone tone-${t.tone}`}>{t.icon}</span>
          <div className="ps-tx__body">
            <div className="ps-strong">{t.title}</div>
            <div className="ps-xs ps-dim-2">{t.meta}</div>
          </div>
          <span className={`ps-tx__amt ${t.amount.startsWith("+") ? "is-in" : ""}`}>{t.amount}</span>
        </div>
      ))}
    </div>

    <TabBar />
  </div>
);

/* ------------------------------------------------------------------ */
/* Lightning payment success                                           */
/* ------------------------------------------------------------------ */

export const LightningScreen = () => (
  <div className="ps ps-ln">
    <div className="ps-row ps-ln__top">
      <span />
      <span className="ps-iconbtn"><IconClose /></span>
    </div>
    <div className="ps-result">
      <span className="ps-result__ring" />
      <span className="ps-result__ring" />
      <span className="ps-result__badge"><IconCheck /></span>
    </div>
    <div className="ps-h ps-center">Payment Successful</div>
    <div className="ps-ln__amount">
      <small>₦</small>25,000
    </div>
    <div className="ps-sm ps-dim ps-center">{toSats(25000)} sats</div>

    <div className="ps-card ps-details">
      {[
        ["To", "Mama Put Kitchen"],
        ["Network", "Lightning"],
        ["Network fee", "2 sats"],
        ["Time", "13/12/2026 · 14:05"],
      ].map(([k, v]) => (
        <div key={k} className="ps-row ps-details__row">
          <span className="ps-dim">{k}</span>
          <span className="ps-strong">{v}</span>
        </div>
      ))}
    </div>
    <div className="ps-spacer" />
    <div className="ps-btn">Done</div>
    <div className="ps-btn is-secondary"><IconExport /> Share receipt</div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Seed phrase backup: 4 steps                                         */
/* ------------------------------------------------------------------ */

const SeedHeader = ({ step, title, body }) => (
  <div className="ps-seed__head">
    <div className="ps-steps">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={i <= step ? "is-on" : ""} />
      ))}
    </div>
    <div className="ps-h">{title}</div>
    {body && <div className="ps-sm ps-dim">{body}</div>}
  </div>
);

const SeedGenerate = () => (
  <>
    <SeedHeader step={0} title="Creating your wallet" />
    <div className="ps-seed__center">
      <div className="ps-seed__keyorb">
        <IconKey />
      </div>
      <div className="ps-strong">Generating keys on this device</div>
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
    <SeedHeader step={1} title="Write down these 12 words" body="On paper, in this order. You'll be asked for a few of them next." />
    <div className="ps-card ps-words">
      {[0, 1].map((col) => (
        <div key={col} className="ps-words__col">
          {EXAMPLE_WORDS.slice(col * 6, col * 6 + 6).map((w, i) => (
            <span key={w} className="ps-word">
              <em>{col * 6 + i + 1}</em>
              {w}
            </span>
          ))}
        </div>
      ))}
    </div>
    <div className="ps-notice tone-red">
      <IconShield />
      <span>Never share these words. Anyone who has them can take your money.</span>
    </div>
    <div className="ps-spacer" />
    <div className="ps-btn">I&apos;ve written them down</div>
  </>
);

const SeedVerify = () => (
  <>
    <SeedHeader step={2} title="Confirm your phrase" body="Tap the correct word for each position." />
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
    <div className="ps-spacer" />
    <div className="ps-btn is-muted">Confirm</div>
  </>
);

const SeedRestore = () => (
  <>
    <SeedHeader step={3} title="You're backed up" />
    <div className="ps-seed__center">
      <div className="ps-result ps-result--sm">
        <span className="ps-result__badge"><IconCheck /></span>
      </div>
      <div className="ps-strong">Backup verified</div>
      <div className="ps-dim ps-sm ps-center">
        Lost your phone? Install Sabi on any device and restore with your 12 words.
      </div>
    </div>
    <div className="ps-card ps-row ps-gap-8">
      <span className="ps-tone tone-green"><IconRepeat /></span>
      <div>
        <div className="ps-strong">Restore wallet</div>
        <div className="ps-xs ps-dim-2">Enter your 12-word recovery phrase</div>
      </div>
    </div>
    <div className="ps-spacer" />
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
/* Bills hub                                                           */
/* ------------------------------------------------------------------ */

export const BillsScreen = () => (
  <div className="ps ps-bills">
    <TopBar
      right={
        <span className="ps-pill">
          <IconReceipt /> Order history
        </span>
      }
    />
    <div>
      <div className="ps-h1">Utilities</div>
      <div className="ps-sm ps-dim ps-bills__lead">
        Top up and pay bills straight from your balance. Priced in Naira, paid in sats.
      </div>
    </div>
    <div className="ps-tiles">
      {[
        ["Airtime", "MTN, Airtel, Glo, 9mobile", <IconPhone key="a" />],
        ["Data", "Bundles for every network", <IconWifi key="d" />],
        ["Electricity", "Prepaid & postpaid meters", <IconBolt key="e" />],
        ["Cable TV", "DStv, GOtv, Startimes", <IconMonitor key="c" />],
      ].map(([label, sub, icon]) => (
        <div key={label} className="ps-tile">
          <span className="ps-tile__icon">{icon}</span>
          <div>
            <div className="ps-strong">{label}</div>
            <div className="ps-xs ps-dim-2">{sub}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="ps-row ps-gap-4 ps-xs ps-muted ps-soon">
      <IconClock /> Coming soon: Water · Internet · Betting
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Ecash with the mint picker open                                     */
/* ------------------------------------------------------------------ */

const MINTS = [
  { name: "Minibits", host: "mint.minibits.cash", sats: "1,500 sats", isDefault: true },
  { name: "Kashu.me", host: "kashu.me", sats: "1,000 sats" },
  { name: "cashu.chat", host: "mint.cashu.chat", sats: "0 sats" },
];

export const EcashScreen = () => (
  <div className="ps ps-ecash">
    <TopBar title="Ecash" right={<Badge>Beta</Badge>} />
    <div className="ps-notice tone-neutral">
      <IconInfo />
      <span>Ecash is in beta and custodial to the mint: the mint holds the sats. Keep amounts small.</span>
    </div>
    <div className="ps-card ps-ecash__balance">
      <div className="ps-row">
        <span className="ps-xs ps-dim-2">Ecash balance</span>
        <span className="ps-iconbtn ps-iconbtn--sm"><IconMore /></span>
      </div>
      <div className="ps-ecash__amount">
        2,500<small> sats</small>
      </div>
      <div className="ps-row ps-xs">
        <span className="ps-dim-2">Default mint: Minibits</span>
        <span className="ps-row ps-gap-4 ps-strong-xs">Mints <IconChevronRight /></span>
      </div>
    </div>

    <div className="ps-scrim" />
    <div className="ps-sheet">
      <span className="ps-sheet__handle" />
      <div className="ps-h">Mints</div>
      <div className="ps-xs ps-dim">Your default mint is used for Add, Send and Withdraw.</div>
      <div className="ps-mints">
        {MINTS.map((m) => (
          <div key={m.name} className="ps-mint">
            <span className="ps-mint__icon"><IconBank /></span>
            <div className="ps-mint__body">
              <div className="ps-row ps-gap-4">
                <span className="ps-strong">{m.name}</span>
                {m.isDefault && <Badge>Default</Badge>}
              </div>
              <div className="ps-xs ps-dim-2">{m.host}</div>
              <div className="ps-row ps-gap-8 ps-xs">
                <span className="ps-online">Online</span>
                <span>{m.sats}</span>
              </div>
            </div>
            <IconChevronRight className="ps-dim" />
          </div>
        ))}
      </div>
      <div className="ps-btn is-secondary"><IconPlus /> Add mint by URL</div>
    </div>
  </div>
);
