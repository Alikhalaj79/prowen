"use client";

import { useContent, t } from "@/lib/api";
import "./stats.css";

export default function Stats({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="stats">
      {[1, 2, 3, 4].map((n) => (
        <div className={"stat stat-" + n} key={Math.random()}>
          <div className="stat-value">{t(content, "stats." + n + ".value")}</div>
          <div className="stat-label">{t(content, "stats." + n + ".label")}</div>
        </div>
      ))}
    </div>
  );
}
