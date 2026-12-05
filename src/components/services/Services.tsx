"use client";

import { useState } from "react";
import _ from "lodash";
import { useContent, t } from "@/lib/api";
import "./services.css";

const serviceDetails = [
  { tone: "event", icon: "/images/services/event.png" },
  { tone: "live", icon: "/images/services/live.png" },
  { tone: "social", icon: "/images/services/social.png" },
  { tone: "club", icon: "/images/services/club.png" },
];

function ServiceImage() {
  return (
    <picture className="service-image">
      <source
        media="(max-width: 480px)"
        srcSet="/images/services/content-mobile/image%2045%20(1).png"
      />
      <img src="/images/services/content-desktop/image%2045.png" />
    </picture>
  );
}

export default function Services({ locale }: any) {
  const content = useContent(locale);
  const [activeIndex, setActiveIndex] = useState<number | null>(1);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  const items = _.map([1, 2, 3, 4], (number) => ({
    ...serviceDetails[number - 1],
    num: _.padStart(String(number), 2, "0"),
    title: t(content, "services." + number + ".title"),
    text: t(content, "services." + number + ".text"),
  }));

  return (
    <div className="services" id="services">
      <div className="services-heading">
        <h4 className="services-title" id="title">
          <span>{t(content, "services.title1")}</span>
          <span className="services-title-accent">{t(content, "services.title2")}</span>
        </h4>
        <p className="services-subtitle">{t(content, "services.subtitle")}</p>
      </div>
      <div className="services-showcase">
        {items.map((item, index) => {
          const isActive = activeIndex === index;
          const panelId = "service-panel-" + index;

          return (
            <div
              className={"service-item service-item--" + item.tone + (isActive ? " is-active" : "")}
              key={item.num}
            >
              <button
                type="button"
                className="service-card"
                aria-expanded={isActive}
                aria-controls={panelId}
                onClick={() => setActiveIndex(isActive ? null : index)}
              >
                <span className="service-num">{item.num}</span>
                <img className="service-icon" src={item.icon} />
                <span className="service-title">{item.title}</span>
                <span className="service-accent-line" />
                <span className="service-description">{item.text}</span>
                <span className="service-more" aria-hidden="true" />
              </button>
              <div className="service-panel" id={panelId} aria-hidden={!isActive}>
                <div className="service-panel-inner">
                  <p className="service-panel-description">{item.text}</p>
                  <ServiceImage />
                  <div className="services-progress">
                    <span />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
