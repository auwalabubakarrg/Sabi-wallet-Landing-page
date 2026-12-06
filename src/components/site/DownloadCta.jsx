import { APK_DOWNLOAD_URL, APP_STORE, PLAY_STORE, DOWNLOAD_NOTE } from "../../config/site";
import { IconAndroid, IconApple, IconPlay } from "../icons";
import "./DownloadCta.css";

export const DownloadButton = ({ size = "lg", label = "Download APK", className = "" }) => (
  <a
    href={APK_DOWNLOAD_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`dl-btn dl-btn--${size} ${className}`}
  >
    <IconAndroid size={size === "sm" ? 18 : 22} />
    <span>{label}</span>
  </a>
);

const StorePill = ({ icon, name, store }) =>
  store.available && store.url ? (
    <a href={store.url} target="_blank" rel="noopener noreferrer" className="store-pill store-pill--live">
      {icon}
      <span>{name}</span>
    </a>
  ) : (
    <span className="store-pill" aria-label={`${name}: coming soon`}>
      {icon}
      <span>{name}</span>
      <em>Coming soon</em>
    </span>
  );

export const StoreStatus = () => (
  <div className="store-status">
    <StorePill icon={<IconPlay size={14} />} name="Google Play" store={PLAY_STORE} />
    <StorePill icon={<IconApple size={15} />} name="App Store" store={APP_STORE} />
  </div>
);

const DownloadCta = ({ align = "start", showNote = true }) => (
  <div className={`dl-cta dl-cta--${align}`}>
    <div className="dl-cta__row">
      <DownloadButton />
      <StoreStatus />
    </div>
    {showNote && <p className="dl-cta__note">{DOWNLOAD_NOTE}</p>}
  </div>
);

export default DownloadCta;
