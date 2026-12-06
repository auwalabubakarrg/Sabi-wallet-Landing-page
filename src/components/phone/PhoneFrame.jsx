import "./phone.css";

const StatusBar = () => (
  <div className="ps-status" aria-hidden="true">
    <span>9:41</span>
    <span className="ps-status__icons">
      <i className="ps-signal">
        <b />
        <b />
        <b />
        <b />
      </i>
      <i className="ps-battery" />
    </span>
  </div>
);

/**
 * CSS-drawn phone. Scale it by setting `--s` on any ancestor (default 1 ≈ 320px wide).
 */
const PhoneFrame = ({ children, className = "", label }) => (
  <div className={`phone ${className}`} role="img" aria-label={label}>
    <div className="phone__screen">
      <div className="phone__island" />
      <StatusBar />
      <div className="phone__content">{children}</div>
    </div>
  </div>
);

export default PhoneFrame;
