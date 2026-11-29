import React from "react";
import "./Skills.css";
import "../../i18n";
import { useTranslation } from "react-i18next";

const skillCategories = [
  "frontend",
  "backend",
  "ecommerce",
  "quality",
  "aiAutomation",
  "toolsDeployment",
  "strengths",
  "collaboration",
  "languages"
];

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="skills">
      <h2 className="skills-title">
        {t("skills.title")}
      </h2>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skills-card" key={category}>
            <h3>{t(`skills.${category}.title`)}</h3>

            <ul>
              {t(`skills.${category}.items`, {
                returnObjects: true
              }).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
