import Reveal, { LineReveal } from "./Reveal";
import { IconCheck } from "../icons";

/**
 * One idea per section: big broken-line headline, short copy, a few proof points, one strong visual.
 */
const FeatureSection = ({ id, index, eyebrow, badge, title, body, points = [], visual, reverse = false, tone = "orange" }) => (
  <section className={`section feature ${reverse ? "feature--reverse" : ""} feature--${tone}`} id={id}>
    <div className="container feature__inner">
      <div className="feature__copy">
        <Reveal className="feature__eyebrow">
          {index && <span className="feature__index">{index}</span>}
          <span className="eyebrow">{eyebrow}</span>
          {badge && <span className="badge-soon">{badge}</span>}
        </Reveal>
        <LineReveal className="h2 feature__title" lines={title} accentLast />
        <Reveal delay={0.1}>
          <p className="lead">{body}</p>
        </Reveal>
        {points.length > 0 && (
          <Reveal delay={0.18} as="ul" className="feature__points">
            {points.map((p) => (
              <li key={p}>
                <span><IconCheck size={14} strokeWidth={2.5} /></span>
                {p}
              </li>
            ))}
          </Reveal>
        )}
      </div>

      <Reveal className="feature__visual" y={40} delay={0.1}>
        <div className="feature__halo" aria-hidden="true" />
        {visual}
      </Reveal>
    </div>
  </section>
);

export default FeatureSection;
