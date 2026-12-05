"use client";

import { useContent, t } from "@/lib/api";
import "./paperwork.css";

export default function Paperwork({ locale }: { locale: string }) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="paperwork" id="lifecycle">
      <div className="paperwork-content">
        <div className="paperwork-heading">
          <h2 className="paperwork-title">
            <span>{t(content, "paperwork.title1")}</span>
            <span className="paperwork-title-accent">{t(content, "paperwork.title2")}</span>
          </h2>
          <p className="paperwork-subtitle">{t(content, "paperwork.subtitle")}</p>
        </div>
        <div className="paperwork-row">
          <div className="paperwork-item paperwork-item--without">
            <img src="/images/paperwork/left.png" />
            <span className="paperwork-label">{t(content, "paperwork.without")}</span>
          </div>
          <div className="paperwork-arrow" aria-hidden="true">
            <span className="paperwork-arrow-desktop">→</span>
            <span className="paperwork-arrow-mobile">↓</span>
          </div>
          <div className="paperwork-item paperwork-item--with">
            <img src="/images/paperwork/right.png" />
            <span className="paperwork-label">{t(content, "paperwork.with")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
