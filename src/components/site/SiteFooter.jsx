import { Link } from "react-router-dom";
import logo from "../../../assets/images/sabi-wordmark-white.svg";
import { APK_DOWNLOAD_URL, DOWNLOAD_NOTE, GITHUB_REPO, LICENSE_URL, SOCIALS } from "../../config/site";
import "./SiteFooter.css";

const SiteFooter = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <img src={logo} alt="Sabi" width="68" height="32" loading="lazy" />
          <p>
            A non-custodial Bitcoin and Lightning wallet, built in Nigeria. Open source under the MIT
            license.
          </p>
          <p className="site-footer__status">{DOWNLOAD_NOTE}</p>
        </div>

        <div className="site-footer__cols">
          <div>
            <h4>Product</h4>
            <ul>
              <li><Link to={{ pathname: "/", hash: "#features" }}>Features</Link></li>
              <li><Link to={{ pathname: "/", hash: "#security" }}>Security</Link></li>
              <li><Link to={{ pathname: "/", hash: "#faq" }}>FAQ</Link></li>
              <li><a href={APK_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">Download APK</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">Source code</a></li>
            </ul>
          </div>
          <div>
            <h4>Community</h4>
            <ul>
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy">Privacy</Link></li>
              <li><Link to="/terms">Terms</Link></li>
              <li><a href={LICENSE_URL} target="_blank" rel="noopener noreferrer">License (MIT)</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Sabi Wallet. Built in Nigeria.</span>
        <span>Your keys. Your coins.</span>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
