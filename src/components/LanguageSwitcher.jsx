import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "../styles/LanguageSwitcher.css";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: "en", label: "EN", flag: "🇺🇸" },
    { code: "pt", label: "PT", flag: "🇧🇷" },
    { code: "es", label: "ES", flag: "🇪🇸" },
  ];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <motion.div
      className="language-switcher"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
    >
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`lang-btn ${i18n.language === lang.code ? "active" : ""}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flag">{lang.flag}</span>
          <span className="label">{lang.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
};

export default LanguageSwitcher;
