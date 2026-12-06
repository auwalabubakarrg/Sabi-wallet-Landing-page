import "./phone.css";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

const FeaturePhone = ({ className = "" }) => (
  <div className={`fphone ${className}`} role="img" aria-label="Feature phone showing the Sabi USSD menu">
    <div className="fphone__speaker" />
    <div className="fphone__screen">
      <div className="fphone__bar">
        <span>Sabi Wallet</span>
        <span>▮▮▮</span>
      </div>
      <ol className="fphone__menu">
        <li className="is-on">Check balance</li>
        <li>Send sats</li>
        <li>Receive</li>
        <li>Buy airtime</li>
      </ol>
      <div className="fphone__soft">
        <span>Select</span>
        <span>Back</span>
      </div>
    </div>
    <div className="fphone__nav">
      <span />
      <span className="fphone__dpad" />
      <span />
    </div>
    <div className="fphone__keys">
      {keys.map((k) => (
        <span key={k}>{k}</span>
      ))}
    </div>
  </div>
);

export default FeaturePhone;
