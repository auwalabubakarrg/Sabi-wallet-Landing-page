import PhoneFrame from "../phone/PhoneFrame";
import { BillsScreen, EcashScreen, HomeScreen, LightningScreen, SeedScreen } from "../phone/screens";
import Reveal, { LineReveal } from "./Reveal";
import { IconBolt, IconCode, IconKey, IconLock, IconPin, IconReceipt, IconRefresh, IconShield } from "../icons";

const screens = [
  { label: "Home", node: <HomeScreen /> },
  { label: "Lightning", node: <LightningScreen /> },
  { label: "Backup", node: <SeedScreen step={1} /> },
  { label: "Bills", node: <BillsScreen /> },
  { label: "Ecash", node: <EcashScreen /> },
];

const grid = [
  { icon: <IconKey />, title: "Non-custodial", text: "Your keys never leave your phone." },
  { icon: <IconBolt />, title: "Lightning", text: "Instant payments, tiny fees." },
  { icon: <IconRefresh />, title: "Naira-first", text: "Tap your balance to see sats." },
  { icon: <IconShield />, title: "Seed phrase backup", text: "12 words to restore anywhere." },
  { icon: <IconLock />, title: "PIN & biometrics", text: "Lock the app with PIN or fingerprint." },
  { icon: <IconReceipt />, title: "VTU & Bills", text: "Airtime, data, power, TV." },
  { icon: <IconCode />, title: "Open source", text: "MIT licensed and auditable." },
  { icon: <IconPin />, title: "Built in Nigeria", text: "Made in Kaduna, for everyone." },
];

const Showcase = () => (
  <section className="section showcase">
    <div className="container">
      <div className="showcase__head">
        <Reveal>
          <span className="eyebrow">Inside the app</span>
        </Reveal>
        <LineReveal className="h2" lines={["One wallet.", "Everything Bitcoin."]} accentLast />
      </div>
    </div>

    <div className="showcase__rail" tabIndex={0} aria-label="App screens">
      {screens.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06} className="showcase__item">
          <PhoneFrame label={`Sabi ${s.label} screen`}>{s.node}</PhoneFrame>
          <span>{s.label}</span>
        </Reveal>
      ))}
    </div>

    <div className="container">
      <div className="showcase__grid">
        {grid.map((g, i) => (
          <Reveal key={g.title} delay={(i % 4) * 0.05} className="showcase__cell">
            <span className="showcase__icon">{g.icon}</span>
            <strong>{g.title}</strong>
            <span>{g.text}</span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Showcase;
