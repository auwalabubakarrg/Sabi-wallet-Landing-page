import Reveal, { LineReveal } from "./Reveal";

const stats = [
  { value: "0", label: "Custody", text: "We never hold your funds or your keys." },
  { value: "100%", label: "Open source", text: "MIT licensed. Read every line on GitHub." },
  { value: "12", label: "Words", text: "Everything you need to restore your wallet." },
];

const SelfCustody = () => (
  <section className="section custody">
    <div className="custody__mark" aria-hidden="true">₿</div>
    <div className="container custody__inner">
      <Reveal>
        <span className="eyebrow">Self-custody</span>
      </Reveal>
      <LineReveal className="display custody__title" lines={["Real Bitcoin.", "Not an IOU."]} accentLast />
      <Reveal delay={0.1}>
        <p className="lead custody__lead">
          Many apps hold your Bitcoin for you. What you own there is a promise. With Sabi, the keys live on
          your device, so no company, bank or government can freeze, block or seize your money.
        </p>
      </Reveal>
      <div className="custody__stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.1 + i * 0.08} className="custody__stat">
            <span className="custody__value">{s.value}</span>
            <strong>{s.label}</strong>
            <span>{s.text}</span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default SelfCustody;
