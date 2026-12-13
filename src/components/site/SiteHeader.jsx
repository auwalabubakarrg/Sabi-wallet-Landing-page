import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../../../assets/images/sabi-wordmark-white.svg";
import { GITHUB_REPO } from "../../config/site";
import { DownloadButton } from "./DownloadCta";
import { IconClose, IconMenu } from "../icons";
import "./SiteHeader.css";

const sectionLinks = [
  { label: "Features", hash: "#features" },
  { label: "Security", hash: "#security" },
  { label: "FAQ", hash: "#faq" },
];

const pageLinks = [
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const SiteHeader = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled || open ? "is-solid" : ""}`}>
      <div className="container site-header__bar">
        <Link to="/" className="site-header__logo" aria-label="Sabi Wallet home">
          <img src={logo} alt="Sabi" width="68" height="32" />
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {sectionLinks.map((l) => (
            <Link key={l.hash} to={{ pathname: "/", hash: l.hash }}>
              {l.label}
            </Link>
          ))}
          {pageLinks.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
          <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>

        <div className="site-header__actions">
          <DownloadButton size="sm" className="site-header__cta" />
          <button
            className="site-header__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="site-header__mobile"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {sectionLinks.map((l) => (
              <Link key={l.hash} to={{ pathname: "/", hash: l.hash }}>
                {l.label}
              </Link>
            ))}
            {pageLinks.map((l) => (
              <NavLink key={l.to} to={l.to}>
                {l.label}
              </NavLink>
            ))}
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <div className="site-header__mobile-cta">
              <DownloadButton />
              <p>Google Play and App Store coming soon.</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;
