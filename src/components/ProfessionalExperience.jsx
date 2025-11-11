import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation, Trans } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import "../styles/ProfessionalExperience.css";

const ProfessionalExperience = () => {
  const [activeJob, setActiveJob] = useState(0);
  const { t } = useTranslation();

  const skills = [
    "JavaScript",
    "PHP",
    "Python",
    "Node.js",
    "React",
    "Laravel",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "APIs RESTful",
    "Express.js",
    "MySQL",
    "PostgreSQL",
    "Git",
    "Docker",
    "Scrum",
    "Kanban",
  ];

  return (
    <div className="portfolio-container">
      {/* Language Switcher */}
      <LanguageSwitcher />

      {/* Animated Background */}
      <div className="tech-background">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-code"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              y: [-20, -100],
              x: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            {
              ["<>", "{}", "()", "[]", "//", "==="][
                Math.floor(Math.random() * 6)
              ]
            }
          </motion.div>
        ))}
      </div>

      {/* Header Section */}
      <motion.header
        className="header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <motion.h1
          className="name"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          {t("header.name")}
        </motion.h1>
        <motion.div
          className="title-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="typing-effect">
            <span className="role-title">{t("header.title")}</span>
            <span className="cursor">|</span>
          </div>
        </motion.div>

        {/* Social Buttons */}
        <motion.div
          className="social-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <motion.a
            href="https://github.com/muriloprivitera"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn github-btn"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="currentColor"
                d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
              />
            </svg>
            GitHub
          </motion.a>
          <motion.a
            href="https://instagram.com/muriloprivitera"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn instagram-btn"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="currentColor"
                d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
              />
            </svg>
            Instagram
          </motion.a>
        </motion.div>
      </motion.header>

      {/* About Me Section */}
      <section className="about-section">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="tech-bracket">{"<"}</span>
          {t("about.title")}
          <span className="tech-bracket">{"/>"}</span>
        </motion.h2>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div className="about-card" whileHover={{ scale: 1.02 }}>
            <div className="code-line">
              <span className="code-keyword">const</span>{" "}
              <span className="code-variable">desenvolvedor</span> ={" "}
              <span className="code-bracket">{"{"}</span>
            </div>

            <div className="about-text">
              <p>{t("about.paragraph1")}</p>
              <p>{t("about.paragraph2")}</p>
              <p>
                <Trans i18nKey="about.paragraph3">
                  Criei o projeto <strong>NewTec Sistemas</strong>, onde
                  desenvolvo soluções sob medida para o setor de turismo.
                </Trans>
              </p>
              <p>{t("about.paragraph4")}</p>
            </div>

            <div className="code-line">
              <span className="code-bracket">{"}"}</span>;
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Main Achievements Section */}
      <section className="achievements-section">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="tech-bracket">{"["}</span>
          {t("achievements.title")}
          <span className="tech-bracket">{"]"}</span>
        </motion.h2>

        <div className="achievements-grid">
          {["ai", "trading", "newtec"].map((key, index) => {
            const colors = ["#00d4ff", "#51cf66", "#ff6b6b"];
            const icons = ["🤖", "📈", "🚀"];

            return (
              <motion.div
                key={key}
                className="achievement-card"
                initial={{ opacity: 0, y: 50, rotate: -5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  y: -10,
                  boxShadow: `0 20px 60px ${colors[index]}40`,
                  transition: { duration: 0.3 },
                }}
                style={{ borderColor: colors[index] }}
              >
                <motion.div
                  className="achievement-icon"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {icons[index]}
                </motion.div>

                <h3
                  className="achievement-title"
                  style={{ color: colors[index] }}
                >
                  {t(`achievements.items.${key}.title`)}
                </h3>

                <p className="achievement-description">
                  {t(`achievements.items.${key}.description`)}
                </p>

                <div className="achievement-tags">
                  {t(`achievements.items.${key}.tags`, {
                    returnObjects: true,
                  }).map((tag, i) => (
                    <motion.span
                      key={i}
                      className="achievement-tag"
                      style={{
                        borderColor: colors[index],
                        color: colors[index],
                      }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="experience-section">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="tech-bracket">{"<"}</span>
          {t("experience.title")}
          <span className="tech-bracket">{"/>"}</span>
        </motion.h2>

        <div className="timeline-container">
          {["d4sign", "allink", "konecta"].map((jobKey, index) => {
            const colors = ["#00d4ff", "#ff6b6b", "#51cf66"];

            return (
              <motion.div
                key={jobKey}
                className={`timeline-item ${
                  activeJob === index ? "active" : ""
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                onClick={() => setActiveJob(index)}
              >
                <motion.div
                  className="timeline-dot"
                  style={{ backgroundColor: colors[index] }}
                  whileHover={{ scale: 1.5 }}
                  animate={activeJob === index ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5 }}
                />

                <motion.div
                  className="timeline-content"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: `0 10px 40px ${colors[index]}40`,
                  }}
                  style={{
                    borderColor: activeJob === index ? colors[index] : "#333",
                  }}
                >
                  <div className="job-header">
                    <h3 className="company-name">
                      {t(`experience.jobs.${jobKey}.company`)}
                    </h3>
                    <span className="period">
                      {t(`experience.jobs.${jobKey}.period`)}
                    </span>
                  </div>
                  <p className="job-role">
                    {t(`experience.jobs.${jobKey}.role`)}
                  </p>

                  <motion.ul
                    className="tasks-list"
                    initial={{ height: 0 }}
                    animate={{ height: activeJob === index ? "auto" : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {t(`experience.jobs.${jobKey}.tasks`, {
                      returnObjects: true,
                    }).map((task, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          activeJob === index ? { opacity: 1, x: 0 } : {}
                        }
                        transition={{ delay: i * 0.1 }}
                      >
                        <span className="task-bullet">›</span> {task}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="tech-bracket">{"{"}</span>
          {t("skills.title")}
          <span className="tech-bracket">{"}"}</span>
        </motion.h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, type: "spring" }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.3 },
              }}
            >
              <span className="skill-name">{skill}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {t("footer.text")}
        </motion.p>
      </motion.footer>
    </div>
  );
};

export default ProfessionalExperience;
