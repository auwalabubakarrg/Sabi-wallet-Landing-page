import { motion } from "framer-motion";

/** Fade-and-rise on scroll into view. */
const Reveal = ({ children, delay = 0, y = 28, as = "div", className, ...rest }) => {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/** Big headline whose lines slide up from a mask, one after another. */
export const LineReveal = ({ lines, as = "h2", className = "", accentLast = false, immediate = false }) => {
  const Tag = as;
  const animateProps = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-60px" } };
  return (
    <Tag className={className}>
      <motion.span
        style={{ display: "block" }}
        initial="hidden"
        {...animateProps}
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
      >
        {lines.map((line, i) => (
          <span key={i} className="line-mask">
            <motion.span
              className={`line-inner ${accentLast && i === lines.length - 1 ? "accent" : ""}`}
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
};

export default Reveal;
