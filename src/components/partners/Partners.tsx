"use client";

import { useContent, t } from "@/lib/api";
import "./partners.css";

const partners = [
  { className: "winter", src: "/images/partners/winter%20cup.png" },
  { className: "socca", src: "/images/partners/socca%20austria.png" },
  { className: "footbao", src: "/images/partners/footbao.png" },
  { className: "summer", src: "/images/partners/summer%20cup.png" },
];

export default function Partners({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="partners">
      <h1 className="partners-title">{t(content, "partners.title")}</h1>
      <div className="partners-marquee">
        <div className="partners-track">
          {[0, 1].map((copy) => (
            <div className="partners-set" key={copy}>
              {partners.map((partner) => (
                <img
                  className={"partner-logo partner-logo--" + partner.className}
                  key={partner.src}
                  src={partner.src}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
