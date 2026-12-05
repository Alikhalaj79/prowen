"use client";

import { useContent, t } from "@/lib/api";
import "./organized.css";

export default function Organized({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="organized">
      <div className="organized-content">
        <h1 className="organized-title" id="title">
          <span className="organized-title-main">{t(content, "organized.title1")}</span>
          <span className="organized-title-accent">{t(content, "organized.title2")}</span>
        </h1>
        <p className="organized-subtitle">{t(content, "organized.subtitle")}</p>
        <div className="organized-cards">
          <div className="organized-card">
            <img className="organized-icon" src="/images/organized/Icon%20(5).png" />
            <div className="organized-card-copy">
              <h2>{t(content, "organized.ops.title")}</h2>
              <p>{t(content, "organized.ops.text")}</p>
            </div>
          </div>
          <div className="organized-card">
            <img className="organized-icon" src="/images/organized/Icon%20(4).png" />
            <div className="organized-card-copy">
              <h2>{t(content, "organized.tech.title")}</h2>
              <p>{t(content, "organized.tech.text")}</p>
            </div>
          </div>
        </div>
        <a
          className="organized-cta"
          onClick={() => alert("Thank you! We will contact you.")}
        >
          {t(content, "organized.cta")} <span>→</span>
        </a>
      </div>
    </div>
  );
}
