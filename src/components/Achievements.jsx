import { motion } from "framer-motion";
import { Trophy, Github, Lightbulb, Users } from "lucide-react";
import "../styles/Achievements.css";

const IMPACTS = [
  {
    icon:           <Trophy size={22} />,
    title:          "Hackathon Wins",
    subtitle:       "10+ First place finishes at National Level events",
    hasProgressBar: true,
    number:         "10+",
  },
  {
    icon:     <Github size={22} />,
    title:    "Open Source Contributions",
    subtitle: "500+ Merged PRs across major open-source projects",
    number:   "500+",
  },
  {
    icon:     <Lightbulb size={22} />,
    title:    "Innovation Awards",
    subtitle: "15+ Industry recognitions for tech solutions",
    number:   "15+",
  },
  {
    icon:     <Users size={22} />,
    title:    "Community Impact",
    subtitle: "2000+ Members across 50+ events and workshops",
    number:   "2K+",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const cardVariants = {
  hidden:  { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Achievements() {
  return (
    <div className="achievements">
      <div className="achievements__inner">
        {/* Header */}
        <motion.div
          className="achievements__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Track record</p>
          <h2 className="section-title">Our Impact &amp; Legacy</h2>
          <p className="section-subtitle">
            Numbers that reflect the passion and dedication of our community.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="achievements__cards"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {IMPACTS.map((impact, index) => (
            <motion.div
              key={index}
              className={`impact-card ${index === 0 ? "gradient-border" : ""}`}
              variants={cardVariants}
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
              {/* Icon */}
              <motion.div
                className="card-icon"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {impact.icon}
              </motion.div>

              {/* Text */}
              <div className="card-middle">
                <h3 className="card-title">{impact.title}</h3>
                <p className="subtitle-text">{impact.subtitle}</p>
                {impact.hasProgressBar && (
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
                      style={{ transformOrigin: "left" }}
                    />
                  </div>
                )}
              </div>

              {/* Decorative number */}
              <div className="card-number" aria-hidden="true">
                {impact.number}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
