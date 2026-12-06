// Single source of truth for links and download status.
// When the Play Store / App Store listings go live, flip the flags below
// and every CTA on the site updates.

export const GITHUB_REPO = "https://github.com/auwalrg8/Sabi";
export const APK_DOWNLOAD_URL = `${GITHUB_REPO}/releases/latest`;
export const LICENSE_URL = `${GITHUB_REPO}/blob/main/LICENSE`;

export const PLAY_STORE = {
  available: false,
  url: "https://play.google.com/store/apps/details?id=com.sabi.app",
};

export const APP_STORE = {
  available: false,
  url: null,
};

export const DOWNLOAD_NOTE = "Available now as APK. Google Play and App Store coming soon.";

export const SOCIALS = [
  { name: "X", url: "https://x.com/SabiWallet" },
  { name: "GitHub", url: GITHUB_REPO },
  { name: "Discord", url: "https://discord.gg/3gAArGWt" },
  { name: "Telegram", url: "https://t.me/sabiwallet" },
];
