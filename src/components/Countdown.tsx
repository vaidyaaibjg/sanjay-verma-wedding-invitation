"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding";
import { Heart } from "./Icons";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Parts | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function Unit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="cd-unit">
      <span className="cd-value">{text}</span>
      <span className="cd-label">{label}</span>
    </div>
  );
}

export function Countdown() {
  const target = new Date(wedding.countdownTarget).getTime();
  const lastEnd = new Date(wedding.lastEventEnd).getTime();
  const [parts, setParts] = useState<Parts | null | undefined>(undefined);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      setParts(diff(target));
      setNow(Date.now());
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (parts === null && now !== null) {
    return (
      <p className="cd-done">
        {now < lastEnd
          ? "The celebrations have begun"
          : "Thank you for celebrating with us"}
      </p>
    );
  }

  const p = parts ?? null;
  return (
    <div className="cd-grid" role="timer" aria-live="off">
      <Unit value={p?.days ?? null} label="Days" />
      <Unit value={p?.hours ?? null} label="Hours" />
      <Unit value={p?.minutes ?? null} label="Minutes" />
      <Unit value={p?.seconds ?? null} label="Seconds" />
    </div>
  );
}

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function MonthCalendar() {
  const { year, monthIndex, highlight } = wedding.calendar;
  const first = new Date(year, monthIndex, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${wedding.groom.first} & ${wedding.bride.first} · The Wedding`
  )}&dates=20270129T123000Z/20270129T183000Z&location=${encodeURIComponent(
    "Hyatt Ista, Pune, Adjacent to Aga Khan Palace, Kalyani Nagar, Pune 411 006"
  )}&details=${encodeURIComponent(
    "Friday, 29 January 2027 at Hyatt Ista, Pune. Sera Bandhi 6:00 PM onwards, Baraat 6:30 PM onwards, Varmala and Reception 8:00 PM onwards."
  )}`;

  const handleAddClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const ua = navigator.userAgent;
    const appleTouch =
      navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    if (/iPad|iPhone|iPod/.test(ua) || appleTouch) {
      e.preventDefault();
      window.location.assign(
        new URL("/api/calendar", window.location.origin).toString()
      );
    }
  };

  return (
    <div className="calendar">
      <p className="calendar-month">{wedding.monthYear}</p>
      <div className="calendar-grid calendar-head">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className="calendar-grid calendar-body">
        {cells.map((d, i) => {
          const hi = d !== null && highlight.includes(d);
          return (
            <span
              key={i}
              className={hi ? "is-highlight" : undefined}
              style={
                hi
                  ? { animationDelay: `${highlight.indexOf(d!) * 0.35}s` }
                  : undefined
              }
            >
              {hi && <Heart className="calendar-heart" />}
              <b>{d ?? ""}</b>
            </span>
          );
        })}
      </div>
      <div className="calendar-legend">
        {wedding.days.map((d) => (
          <div key={d.day} className="calendar-legend-item">
            <span className="calendar-legend-date">{d.day} Jan</span>
            <span className="calendar-legend-title">{d.title}</span>
          </div>
        ))}
      </div>
      <div className="calendar-actions">
        <a
          className="calendar-add"
          href={gcalUrl}
          target="_blank"
          rel="noreferrer"
          onClick={handleAddClick}
        >
          Add to Calendar
        </a>
      </div>
    </div>
  );
}
