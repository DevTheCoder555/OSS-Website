import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import "../styles/Contact.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submit
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="contact">
      <div className="contact__inner">
        {/* Header */}
        <motion.div
          className="contact__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Say hello</p>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">
            Got an idea, question, or want to collaborate? Drop us a message.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="contact__card"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {submitted ? (
            /* Success state */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "40px 20px",
                gap: "16px",
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
              >
                <CheckCircle size={48} color="var(--accent-green)" />
              </motion.div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--text-primary)" }}>
                Message Sent!
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>
                We&apos;ll get back to you soon.
              </p>
              <button
                className="contact__submit"
                style={{ marginTop: "8px" }}
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            /* Form */
            <motion.form
              className="contact__form"
              onSubmit={handleSubmit}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="form-group" variants={itemVariants}>
                <label className="form-label" htmlFor="name">Name:</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="[ Enter your name ]"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              <motion.div className="form-group" variants={itemVariants}>
                <label className="form-label" htmlFor="email">E-Mail:</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="[ Enter your email ]"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              <motion.div className="form-group" variants={itemVariants}>
                <label className="form-label" htmlFor="message">Message:</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="[ Write your message here ]"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  className="contact__submit"
                  disabled={loading}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {loading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        style={{ display: "inline-block" }}
                      >
                        ◌
                      </motion.span>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>[ Execute ]</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
