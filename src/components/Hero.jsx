import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "../styles/hero.css";

import emoji1 from "../assets/emoji1.png";
import emoji2 from "../assets/emoji2.png";
import emoji3 from "../assets/emoji3.png";
import emoji4 from "../assets/emoji4.png";

const CODE_SNIPPET = `while(true){ contribute(); }
#include <bits/stdc++.h>
using namespace std;

string ltrim(const string &);
string rtrim(const string &);
vector<string> split(const string &);

vector<int> compareTriplets(vector<int> a, vector<int> b) {
    int alice = 0;
    int bob = 0;
    for(int i = 0; i < 3; i++) {
        if(a[i] > b[i]) { alice++; }
        else if(a[i] < b[i]) { bob++; }
    }
    return {alice, bob};
}

int main() {
    ofstream fout(getenv("OUTPUT_PATH"));
    string a_temp_temp;
    getline(cin, a_temp_temp);
    vector<string> a_temp = split(rtrim(a_temp_temp));
    vector<int> a(3);
    for (int i = 0; i < 3; i++) {
        int a_item = stoi(a_temp[i]);
        a[i] = a_item;
    }
    vector<int> result = compareTriplets(a, b);
    for (size_t i = 0; i < result.size(); i++) {
        fout << result[i];
        if (i != result.size() - 1) fout << " ";
    }
    fout << "\\n";
    fout.close();
    return 0;
}
`.repeat(20);

const TYPING_LINES = [
  "Hello !",
  "Welcome to OSS",
  "Fueling TechPassion", "Through Open Source",
];

const STATS = [
  { num: "500+", label: "Open Source PRs" },
  { num: "2K+",  label: "Members" },
  { num: "50+",  label: "Events" },
  { num: "10+",  label: "Hackathon Wins" },
];

const emojis = [emoji1, emoji2, emoji3, emoji4];

export default function Hero({ onCTAClick }) {
  // ── Typewriter state ─────────────────────────────────────
  const [displayedText, setDisplayedText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentLine = TYPING_LINES[lineIndex];
    let timer;

    if (!isDeleting && charIndex < currentLine.length) {
      timer = setTimeout(() => {
        setDisplayedText(currentLine.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 90);
    } else if (!isDeleting && charIndex === currentLine.length) {
      timer = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => {
        setDisplayedText(currentLine.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 45);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setLineIndex((l) => (l + 1) % TYPING_LINES.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, lineIndex, isDeleting]);

  // ── Emoji cycling ────────────────────────────────────────
  const [emojiIndex, setEmojiIndex] = useState(0);
  const [emojiVisible, setEmojiVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setEmojiVisible(false);
      setTimeout(() => {
        setEmojiIndex((p) => (p + 1) % emojis.length);
        setEmojiVisible(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // ── Animation variants ───────────────────────────────────
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  const statVariants = {
    hidden:  { opacity: 0, y: 12 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.9 + i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <div className="hero scanlines">
      {/* Scrolling code background */}
      <div className="hero__code-bg">
        <pre>{CODE_SNIPPET}</pre>
      </div>

      {/* Corner decorations */}
      <motion.div
        className="hero__corner-tl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      />
      <motion.div
        className="hero__corner-br"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      />

      {/* Main content */}
      <motion.div
        className="hero__content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Status tag */}
        <motion.div className="hero__tag" variants={itemVariants}>
          <span className="hero__tag-dot" />
          Open Source Society
        </motion.div>

        {/* Typewriter heading */}
        <motion.h1 className="hero__heading" variants={itemVariants}>
          {displayedText}
          <span className="cursor" aria-hidden="true" />
        </motion.h1>

        {/* Subheading */}
        <motion.p className="hero__subheading" variants={itemVariants}>
          Building tomorrow's tech leaders through open-source collaboration,
          hackathons, and community-driven innovation.
        </motion.p>

        {/* CTAs */}
        <motion.div className="hero__cta" variants={itemVariants}>
          <motion.button
            className="hero__btn hero__btn--primary"
            onClick={onCTAClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>&#9654;</span> Explore Domains
          </motion.button>
          <motion.button
            className="hero__btn hero__btn--secondary"
            onClick={() => {
              const el = document.getElementById("contact");
              if (!el) return;
              const navH = parseInt(
                getComputedStyle(document.documentElement)
                  .getPropertyValue("--navbar-height") || "68", 10
              );
              window.scrollTo({
                top: el.getBoundingClientRect().top + window.scrollY - navH,
                behavior: "smooth",
              });
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Stats */}
        <div className="hero__stats">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="hero__stat"
              variants={statVariants}
              custom={i}
              initial="hidden"
              animate="visible"
            >
              <span className="hero__stat-num">{stat.num}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating emoji */}
      <div className="hero__emoji">
        <motion.img
          key={emojiIndex}
          src={emojis[emojiIndex]}
          alt="emoji"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: emojiVisible ? 1 : 0, scale: emojiVisible ? 1 : 0.7 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}
