import { motion } from "framer-motion";
import "../styles/AboutUs.css";

const PILLARS = [
  {
    symbol: "01",
    heading: "Research & Development",
    body: "Conducting applied R&D on open source technologies to solve real-world problems across disciplines.",
  },
  {
    symbol: "02",
    heading: "Training & Capacity Building",
    body: "Empowering students and faculty through hands-on training in modern open source software ecosystems.",
  },
  {
    symbol: "03",
    heading: "Consultancy & Customization",
    body: "Tailoring open source solutions to precise institutional and industry requirements.",
  },
  {
    symbol: "04",
    heading: "Community & Collaboration",
    body: "Building an open, inclusive platform where contributors learn, build, and ship together.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const fadeLeft = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export default function AboutUs() {
  return (
    <div className="about">
      {/* Ambient glow blobs */}
      <div className="about__blob about__blob--tl" aria-hidden="true" />
      <div className="about__blob about__blob--br" aria-hidden="true" />

      <div className="about__inner">
        {/* ── Header ──────────────────────────────────────────── */}
        <motion.div
          className="about__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={containerVariants}
        >
          <motion.p className="section-label" variants={fadeUp}>
            Who we are
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            About Us
          </motion.h2>
        </motion.div>

        {/* ── Two-column layout ────────────────────────────────── */}
        <div className="about__body">
          {/* Left — prose paragraphs */}
          <motion.div
            className="about__text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={containerVariants}
          >
            <motion.div className="about__badge" variants={fadeUp}>
              <span className="about__badge-dot" />
              R&amp;D Centre for Open Source Software
            </motion.div>

            <motion.p variants={fadeUp}>
              In the present technological landscape,{" "}
              <span className="about__highlight">
                Free and Open Source Software (FOSS)
              </span>{" "}
              is increasingly replacing proprietary software due to its numerous
              advantages — flexibility, transparency, cost efficiency, and
              collaborative development.
            </motion.p>

            <motion.p variants={fadeUp}>
              Despite its widespread adoption, the full potential of open source
              software in transforming research and development of
              software-intensive systems across disciplines is yet to be
              completely realized by the computer science research community.
            </motion.p>

            <motion.p variants={fadeUp}>
              The establishment of this{" "}
              <span className="about__highlight">
                Research and Development Centre for Open Source Software
              </span>{" "}
              aims to create a unique opportunity for all stakeholders of the
              institute — providing a platform for conducting research,
              development, training, and consultancy related to open source
              technologies.
            </motion.p>

            <motion.p variants={fadeUp}>
              The facility will focus on customizing open source solutions
              according to specific institutional and industry requirements,
              while actively training students and faculty in the development,
              implementation, and customization of modern open source software
              technologies.
            </motion.p>

            {/* Terminal-style quote */}
            <motion.div className="about__terminal" variants={fadeUp}>
              <span className="about__terminal-prompt">$</span>
              <span className="about__terminal-text">
                git commit -m &quot;build the future, openly&quot;
              </span>
            </motion.div>
          </motion.div>

          {/* Right — pillars grid */}
          <motion.div
            className="about__pillars"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {PILLARS.map((pillar) => (
              <motion.div
                key={pillar.symbol}
                className="about__pillar"
                variants={fadeLeft}
                whileHover={{ x: 4, borderColor: "rgba(34,197,94,0.3)" }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <span className="about__pillar-num">{pillar.symbol}</span>
                <div>
                  <h3 className="about__pillar-title">{pillar.heading}</h3>
                  <p className="about__pillar-body">{pillar.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
