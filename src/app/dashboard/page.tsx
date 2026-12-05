"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import "./dashboard.css";

type DashboardLocale = "en" | "de" | "ar";
type EventStatus = "upcoming" | "live" | "completed";

type DashboardEvent = {
  id: number;
  slug: string;
  status: EventStatus;
  title: string;
};

type Notice = {
  type: "success" | "error";
  text: string;
};

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    return error.response?.data?.error || error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong. Please try again.";
}

export default function Dashboard() {
  const [locale, setLocale] = useState<DashboardLocale>("en");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [events, setEvents] = useState<DashboardEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    document.title = "Dashboard";
    let active = true;
    setIsLoading(true);
    setNotice(null);

    Promise.all([
      axios.get<{ success: boolean; data: Record<string, Record<string, string>> }>(
        "/api/content?locale=" + locale
      ),
      axios.get<{ success: boolean; data: DashboardEvent[] }>(
        "/api/events?locale=" + locale + "&status=all"
      ),
    ])
      .then(([contentResponse, eventsResponse]) => {
        if (!contentResponse.data.success || !eventsResponse.data.success) {
          throw new Error("Unable to load dashboard data.");
        }

        if (!active) {
          return;
        }

        const localizedContent = contentResponse.data.data[locale];
        setTitle(localizedContent["hero.title"]);
        setSubtitle(localizedContent["hero.subtitle"]);
        setEvents(eventsResponse.data.data);
      })
      .catch((error: unknown) => {
        if (active) {
          setNotice({ type: "error", text: getErrorMessage(error) });
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [locale]);

  async function saveText(key: "hero.title" | "hero.subtitle", value: string) {
    setSavingKey(key);
    setNotice(null);

    try {
      const response = await axios.put<{ success: boolean; error?: string }>("/api/content", {
        key,
        locale,
        value,
      });
      if (!response.data.success) {
        throw new Error(response.data.error || "Unable to save this text.");
      }
      setNotice({ type: "success", text: "Changes saved." });
    } catch (error) {
      setNotice({ type: "error", text: getErrorMessage(error) });
    } finally {
      setSavingKey(null);
    }
  }

  async function saveEvent(event: DashboardEvent) {
    const key = "event-" + event.id;
    setSavingKey(key);
    setNotice(null);

    try {
      const response = await axios.put<{ success: boolean; error?: string }>("/api/events", {
        id: event.id,
        locale,
        title: event.title,
        status: event.status,
      });
      if (!response.data.success) {
        throw new Error(response.data.error || "Unable to save this event.");
      }
      setNotice({ type: "success", text: "Event changes saved." });
    } catch (error) {
      setNotice({ type: "error", text: getErrorMessage(error) });
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <main className="dashboard">
      <div className="dashboard-shell">
        <header className="dashboard-header">
          <a className="dashboard-logo" href={"/" + locale} aria-label="Back to Prowem">
            <img src="/images/header/Logo%20w%20text%20H%201.png" alt="Prowem" />
          </a>
          <a className="dashboard-back" href={"/" + locale}>
            <span aria-hidden="true">←</span> Back to site
          </a>
        </header>

        <div className="dashboard-intro">
          <div>
            <p className="dashboard-eyebrow">PROWEM / CONTENT</p>
            <h1 className="dashboard-title">Landing dashboard</h1>
            <p className="dashboard-description">Manage landing page content and event details.</p>
          </div>
          <label className="dashboard-language">
            <span>Language</span>
            <select
              value={locale}
              onChange={(event) => setLocale(event.target.value as DashboardLocale)}
            >
              <option value="en">English</option>
              <option value="de">Deutsch</option>
              <option value="ar">Arabic</option>
            </select>
          </label>
        </div>

        {notice && (
          <p className={"dashboard-notice dashboard-notice--" + notice.type} role="status">
            {notice.text}
          </p>
        )}

        <section className="dashboard-panel" aria-labelledby="hero-panel-title">
          <div className="dashboard-panel-heading">
            <div>
              <p className="dashboard-section-kicker">01 / INTRODUCTION</p>
              <h2 id="hero-panel-title">Hero section</h2>
            </div>
            <span className="dashboard-locale-chip">{locale.toUpperCase()}</span>
          </div>

          {isLoading ? (
            <p className="dashboard-loading">Loading page content...</p>
          ) : (
            <div className="dashboard-hero-fields">
              <form
                className="dashboard-field"
                onSubmit={(event) => {
                  event.preventDefault();
                  void saveText("hero.title", title);
                }}
              >
                <label htmlFor="hero-title">Title</label>
                <input
                  id="hero-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Hero title"
                />
                <button className="dashboard-save" disabled={savingKey === "hero.title"}>
                  {savingKey === "hero.title" ? "Saving..." : "Save title"}
                </button>
              </form>

              <form
                className="dashboard-field dashboard-field--wide"
                onSubmit={(event) => {
                  event.preventDefault();
                  void saveText("hero.subtitle", subtitle);
                }}
              >
                <label htmlFor="hero-subtitle">Subtitle</label>
                <textarea
                  id="hero-subtitle"
                  value={subtitle}
                  onChange={(event) => setSubtitle(event.target.value)}
                  rows={3}
                  placeholder="Hero subtitle"
                />
                <button className="dashboard-save" disabled={savingKey === "hero.subtitle"}>
                  {savingKey === "hero.subtitle" ? "Saving..." : "Save subtitle"}
                </button>
              </form>
            </div>
          )}
        </section>

        <section className="dashboard-panel" aria-labelledby="events-panel-title">
          <div className="dashboard-panel-heading">
            <div>
              <p className="dashboard-section-kicker">02 / EVENTS</p>
              <h2 id="events-panel-title">Event listings</h2>
            </div>
            <span className="dashboard-count">{events.length} events</span>
          </div>

          {isLoading ? (
            <p className="dashboard-loading">Loading events...</p>
          ) : (
            <div className="dashboard-events">
              {events.map((event) => (
                <article className="dashboard-event" key={event.id}>
                  <span className="dashboard-event-id">
                    {String(event.id).padStart(2, "0")}
                  </span>
                  <label className="dashboard-event-title">
                    <span>Event title</span>
                    <input
                      value={event.title}
                      onChange={(change) =>
                        setEvents((currentEvents) =>
                          currentEvents.map((current) =>
                            current.id === event.id
                              ? { ...current, title: change.target.value }
                              : current
                          )
                        )
                      }
                    />
                  </label>
                  <label className="dashboard-event-status">
                    <span>Status</span>
                    <select
                      value={event.status}
                      onChange={(change) =>
                        setEvents((currentEvents) =>
                          currentEvents.map((current) =>
                            current.id === event.id
                              ? { ...current, status: change.target.value as EventStatus }
                              : current
                          )
                        )
                      }
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="live">Live</option>
                      <option value="completed">Completed</option>
                    </select>
                  </label>
                  <button
                    className="dashboard-save"
                    disabled={savingKey === "event-" + event.id}
                    onClick={() => void saveEvent(event)}
                  >
                    {savingKey === "event-" + event.id ? "Saving..." : "Save event"}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
