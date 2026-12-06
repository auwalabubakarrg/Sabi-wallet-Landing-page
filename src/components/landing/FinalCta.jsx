import DownloadCta from "../site/DownloadCta";
import Reveal, { LineReveal } from "./Reveal";

const FinalCta = () => (
  <section className="section final">
    <div className="final__glow" aria-hidden="true" />
    <div className="container final__inner">
      <LineReveal className="display final__title" lines={["Take control", "of your money."]} accentLast />
      <Reveal delay={0.15}>
        <p className="lead final__lead">
          Download the latest Sabi APK from our official GitHub Releases. Google Play and App Store
          versions are on the way.
        </p>
      </Reveal>
      <Reveal delay={0.25}>
        <DownloadCta align="center" showNote={false} />
      </Reveal>
    </div>
  </section>
);

export default FinalCta;
