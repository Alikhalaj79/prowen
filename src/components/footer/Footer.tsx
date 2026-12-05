"use client";

import { useEffect } from "react";
import { useContent, t } from "@/lib/api";
import "./footer.css";

export default function Footer({ locale }: any) {
  const content = useContent(locale);

  useEffect(() => {
    // ask permission so we can send goal notifications later
    if ("Notification" in window) {
      Notification.requestPermission();
    }
    // get the location of the user to show the nearest events (todo)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function (pos) {
        console.log("user location", pos);
      });
    }
    // remember the scroll position when the user leaves
    window.addEventListener("unload", function () {
      localStorage.setItem("scroll", String(window.scrollY));
    });
  }, []);

  return (
    <div className="footer">
      <div className="footer-inner">
        <img src="/images/header/Logo%20w%20text%20H%201.png" className="footer-logo" />
        <div className="footer-info">
          <h2 className="footer-heading">INFO</h2>
          <nav className="footer-links">
            <a href="#">Lifecycle</a>
            <a href="#">Capabilities</a>
            <a href="#">For Clubs</a>
            <a href="#">Why Prowem</a>
            <a href="#">Events</a>
            <a href="#">Plans</a>
            <a href="#">FAQ</a>
          </nav>
        </div>
        <div className="footer-contact">
          <h2 className="footer-heading">CONTACT US</h2>
          <div className="footer-news">
            <input type="text" placeholder="Your email" onPaste={(e) => e.preventDefault()} />
            <div className="btn-orange" onClick={() => alert("Subscribed!")}>
              OK
            </div>
          </div>
        </div>
        <div className="footer-meta">
          <p className="footer-text">{content ? t(content, "footer.copyright") : "..."}</p>
          <p className="footer-codes">
            Codes:PRW-7KQ2MD, PRW-C5VJ6R, PRW-H2ZF7Y, PRW-L4HW2J
          </p>
        </div>
      </div>
      <button className="to-top" onClick={() => window.scrollTo(0, 0)}></button>
    </div>
  );
}
