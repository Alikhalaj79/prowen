"use client";

// @ts-ignore
import moment from "moment/min/moment-with-locales";

const eventImages: Record<string, string> = {
  "winter-cup-2026": "/images/events/winter%20cup.png",
  "international-u17": "/images/events/international.png",
  "kleinfeld-wm-2026": "/images/events/kleinfield.png",
  "socca-finals": "/images/events/socca%20finals.png",
};

export default function EventCard({ event, moreText, teamsText }: any) {
  const image = eventImages[event.slug] || event.image;

  return (
    <div className="event-card">
      <div className="event-image-wrap">
        <img src={image} className="event-img" />
        <span className={"event-status event-status--" + event.status}>{event.status}</span>
      </div>
      <div className="event-body">
        <h2 className="event-title">{event.title}</h2>
        <p className="event-desc">{event.description}</p>
        <div className="event-meta">
          <span>
            <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20zM16 5.5a3 3 0 0 1 0 5.8M18 14a4 4 0 0 1 2.5 3.7V20h-3" /></svg>
            {event.teams} {teamsText}
          </span>
          <span>
            <svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>
            {event.location}
          </span>
          <span>
            <svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="15" rx="2" /><path d="M8 3v6M16 3v6M4 11h16" /></svg>
            {moment(event.start_date).format("DD MMM YYYY")}
          </span>
        </div>
        <span className="event-action" onClick={() => alert("Coming soon")}>
          {moreText} →
        </span>
      </div>
    </div>
  );
}
