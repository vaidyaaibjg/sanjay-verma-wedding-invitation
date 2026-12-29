"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";
import { Countdown, MonthCalendar } from "./Countdown";
import Cover from "./Cover";
import EntranceCelebration from "./EntranceCelebration";
import {
  CoupleMonogram,
  DetailIllustration,
  MusicNote,
  type DetailKey,
} from "./Icons";

/* eslint-disable @next/next/no-img-element */

/* ----------------------------------------------------- 1. Estate Hero */

function EstateHero() {
  return (
    <section className="estate-hero">
      <div className="estate-hero-media" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/art/estate-garden-poster.webp"
        >
          <source src="/videos/estate-garden-breeze.webm" type="video/webm" />
          <source src="/videos/estate-garden-breeze.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="estate-hero-scrim" aria-hidden="true" />

      <header className="hero-topbar">
        <span className="hero-top-meta hero-top-left">{wedding.headerLocation}</span>
        <CoupleMonogram className="hero-top-monogram" />
        <span className="hero-top-meta hero-top-right">{wedding.headerDate}</span>
      </header>

      <div className="hero-center-stage">
        <div className="hero-lace-card">
          <div className="hero-card-paper">
            <p className="hero-card-invocation">{wedding.invocation}</p>
            <p className="hero-card-eyebrow">
              You are cordially invited
              <br />
              to the wedding of
            </p>
            <h1 className="hero-card-names">
              <img
                src="/art/script-sanjay.webp"
                alt={wedding.groom.first}
                className="hero-script-word"
                width={720}
                height={359}
              />
              <span className="hero-card-and">And</span>
              <img
                src="/art/script-krisha.webp"
                alt={wedding.bride.first}
                className="hero-script-word hero-script-krisha"
                width={720}
                height={355}
              />
            </h1>
          </div>
          <img
            className="hero-lace-frame"
            src="/art/hero-lace-frame.webp"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1024}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ 2. Welcome & Story */

function WelcomeSection() {
  return (
    <section className="band band-cream welcome-band">
      <div className="band-inner welcome-grid">
        <div className="welcome-polaroids">
          <figure className="polaroid polaroid-top">
            <div className="polaroid-photo-wrap">
              <img
                src={wedding.photos.polaroidTop.src}
                alt={wedding.photos.polaroidTop.alt}
                className="polaroid-photo"
              />
            </div>
          </figure>
          <figure className="polaroid polaroid-bottom">
            <div className="polaroid-photo-wrap">
              <img
                src={wedding.photos.polaroidBottom.src}
                alt={wedding.photos.polaroidBottom.alt}
                className="polaroid-photo polaroid-photo-face"
              />
            </div>
          </figure>
        </div>

        <div className="welcome-copy">
          <h2 className="script-heading-img-wrap">
            <img
              src="/art/script-welcome.webp"
              alt={wedding.welcomeHeading}
              className="script-img-welcome"
            />
          </h2>
          <p className="editorial-copy">
            {wedding.invitationLead}{" "}
            <strong className="couple-inline">{wedding.groom.full}</strong> with{" "}
            <strong className="couple-inline">{wedding.bride.full}</strong>{" "}
            <span className="parents-inline">({wedding.bride.relation}{" "}
              {wedding.bride.parents})</span>.
          </p>
          <p className="editorial-copy">{wedding.invitationSecond}</p>
          <div className="welcome-signoff">
            <span className="micro-caps">With Love,</span>
            <img
              src="/art/script-sanjay-krisha-mauve.webp"
              alt={`${wedding.groom.first} & ${wedding.bride.first}`}
              className="script-img-signoff"
            />
            <p className="signoff-families">{wedding.blessingsNote.families}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- 3. Venue Details */

const SHOWCASE_VENUE = {
  venueName: "Hyatt Ista, Pune",
  addressLines: [
    "Ista · Adjacent to Aga Khan Palace,",
    "Kalyani Nagar, Pune 411 006,",
    "Maharashtra",
  ],
  noteLines: [
    "Steeped in tranquil sandstone arches adjacent to the historic Aga Khan Palace gardens for the Sera Bandhi, joyous Baraat, and Varmala and Reception.",
  ],
  timingLines: [
    "Sera Bandhi · 6:00 PM   |   Baraat · 6:30 PM",
    "Varmala and Reception · 8:00 PM Onwards",
  ],
  artSrc: "/art/venue-hyatt.webp",
  artAlt:
    "Black-and-white exterior photograph of Hyatt Ista, Pune hotel entrance",
};

function VenueShowcaseSection() {
  const current = SHOWCASE_VENUE;

  return (
    <section className="band band-sage venue-showcase">
      <div className="band-inner">
        <div className="stacked-header header-white">
          <span className="stacked-kicker">Venue</span>
          <h2 className="stacked-script-img-wrap">
            <img
              src="/art/script-details-white.webp"
              alt="Details"
              className="script-img-stacked script-img-details"
            />
          </h2>
        </div>

        <div className="venue-showcase-grid">
          <div className="venue-showcase-text">
            <h3 className="venue-showcase-name">{current.venueName}</h3>
            <p className="venue-showcase-addr">
              {current.addressLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < current.addressLines.length - 1 && <br />}
                </span>
              ))}
            </p>
            <div className="venue-showcase-note">
              {current.noteLines.map((line) => (
                <p key={line} className="venue-note-line">
                  {line}
                </p>
              ))}
            </div>
            <div className="venue-showcase-timing">
              {current.timingLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <a href="#location" className="venue-jump-link">
              View Map &amp; Directions &darr;
            </a>
          </div>

          <div className="doily-frame-wrap">
            <div className="doily-photo-slot">
              <img
                src={current.artSrc}
                alt={current.artAlt}
                className="doily-photo-img"
              />
            </div>
            <img
              src="/art/doily-venue-frame.webp"
              alt=""
              aria-hidden="true"
              className="doily-lace-overlay"
              width={900}
              height={900}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------- 4. Wedding Day Details */

function CelebrationDetailsSection() {
  return (
    <section className="band band-cream details-band">
      <div className="band-inner">
        <div className="stacked-header header-mauve">
          <span className="stacked-kicker">Wedding</span>
          <h2 className="stacked-script-img-wrap">
            <img
              src="/art/script-details-mauve.webp"
              alt="Details"
              className="script-img-stacked script-img-details"
            />
          </h2>
        </div>

        <div className="details-grid">
          {wedding.details.map((item) => (
            <article key={item.key} className="detail-item">
              <div className="detail-icon-box">
                <DetailIllustration
                  kind={item.key as DetailKey}
                  className="detail-icon"
                />
              </div>
              <h3 className="detail-title">{item.title}</h3>
              <p className="detail-copy">{item.text}</p>
              {item.swatches && (
                <div className="attire-swatches" aria-label="Suggested celebration palette">
                  {item.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="swatch-dot"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------- 5. Flatlay Keepsake Collage */

function KeepsakeFlatlaySection() {
  return (
    <section className="flatlay-band" aria-label="Save the Date Keepsake">
      <img
        src="/art/flatlay-hydrangeas-bg.webp"
        alt=""
        aria-hidden="true"
        className="flatlay-bg"
      />
      <div className="flatlay-vignette" aria-hidden="true" />

      <div className="flatlay-stage">
        {/* Left: Scalloped Cotton Lace Envelope with SK Monogram */}
        <div className="flatlay-envelope" aria-hidden="true">
          <img
            src="/art/envelope-lace-flap.webp"
            alt=""
            className="envelope-img"
            width={1024}
            height={768}
          />
          <CoupleMonogram className="envelope-monogram" variant="mauve" />
        </div>

        {/* Center: Angled Cotton Paper Keepsake Card */}
        <div className="flatlay-card">
          <p className="flatlay-card-date">{wedding.shortDates}</p>
          <img
            src="/art/script-flatlay-quote.webp"
            alt={wedding.flatlayQuote}
            className="script-img-flatlay"
          />
          <p className="flatlay-card-names">
            {wedding.groom.first} &amp; {wedding.bride.first}
          </p>
        </div>

        {/* Right: 4-Frame B&W Photo-Booth Strip of Sanjay & Krisha */}
        <div className="flatlay-strip">
          {wedding.photos.photostrip.map((photo, idx) => (
            <div key={photo.src + idx} className="strip-frame">
              <img src={photo.src} alt={photo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- 6. Wedding Schedule & Photo Triptych */

function ScheduleAndTriptychSection() {
  return (
    <section className="band band-cream schedule-band">
      <div className="band-inner">
        <div className="stacked-header header-olive">
          <span className="stacked-kicker">Wedding Day</span>
          <h2 className="stacked-script-img-wrap">
            <img
              src="/art/script-schedule.webp"
              alt="Schedule"
              className="script-img-stacked script-img-schedule"
            />
          </h2>
        </div>

        <div className="schedule-days-grid">
          {wedding.days.map((day) => (
            <div key={day.day} className="schedule-day-col">
              <p className="schedule-day-heading">
                {day.weekday} · {day.day} {day.month} {day.year}
              </p>
              <div className="schedule-timeline">
                {day.rituals.map((ritual, idx) => (
                  <div key={ritual.title + idx} className="timeline-entry">
                    <span className="timeline-time">{ritual.time}</span>
                    <h3 className="timeline-title">{ritual.title}</h3>
                    <p className="timeline-venue">{ritual.venueShort}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="triptych-grid">
          {wedding.photos.triptych.map((photo, idx) => (
            <figure key={photo.src + idx} className="triptych-frame">
              <img
                src={photo.src}
                alt={photo.alt}
                className={idx === 0 ? "triptych-img-top" : undefined}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- 7. Save the Date Calendar Section */

function CalendarSection() {
  return (
    <section className="band band-sage calendar-band" id="calendar">
      <div className="band-inner calendar-inner">
        <div className="stacked-header header-white">
          <span className="stacked-kicker">Save the Date</span>
          <h2 className="stacked-script-img-wrap">
            <img
              src="/art/script-calendar-white.webp"
              alt="Calendar"
              className="script-img-stacked script-img-calendar"
            />
          </h2>
        </div>

        <Countdown />

        <div className="calendar-card">
          <MonthCalendar />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- 8. Location & Directions Section */

function LocationSection() {
  const current = wedding.venue;
  const embedQ = encodeURIComponent(current.mapsEmbedQuery);

  return (
    <section className="band band-cream locations-band" id="location">
      <div className="band-inner locations-inner">
        <div className="stacked-header header-mauve">
          <span className="stacked-kicker">Wedding Venue</span>
          <h2 className="stacked-script-img-wrap">
            <img
              src="/art/script-location-mauve.webp"
              alt="Location"
              className="script-img-stacked script-img-location"
            />
          </h2>
        </div>

        <div className="location-detail-card">
          <div className="location-detail-head">
            <span className="location-day-tag">{current.dayTag}</span>
            <h3 className="location-event-title">{current.eventsTitle}</h3>
            <p className="location-venue-name">{current.venueName}</p>
            <p className="location-timings">{current.timings.join("  ·  ")}</p>
            <p className="location-addr">
              {current.addressLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < current.addressLines.length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>

          <div className="location-map-frame">
            <iframe
              title={`Map to ${current.venueName}`}
              src={`https://maps.google.com/maps?q=${embedQ}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="location-actions">
            <a
              className="btn-estate"
              href={current.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open {current.venueName} in Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- 9. Frosted Lace Family Blessings Card */

function BlessingsSection() {
  const b = wedding.blessingsNote;
  return (
    <section className="blessings-band">
      <img
        src="/art/estate-garden-hero.webp"
        alt=""
        aria-hidden="true"
        className="blessings-bg"
      />
      <div className="blessings-bg-scrim" aria-hidden="true" />

      <div className="blessings-lace-card">
        <div className="blessings-glass">
          <p className="blessings-kicker">{b.kicker}</p>
          {b.paragraphs.map((p, idx) => (
            <p key={idx} className="blessings-copy">
              {p}
            </p>
          ))}
          <p className="blessings-families">{b.families}</p>
          <img
            src="/art/script-sanjay-krisha-mauve.webp"
            alt={b.signature}
            className="script-img-blessings"
          />
        </div>
        <img
          src="/art/frosted-lace-frame.webp"
          alt=""
          aria-hidden="true"
          className="blessings-lace-overlay"
          width={900}
          height={1200}
        />
      </div>
    </section>
  );
}

/* ---------------------------------------------- 10. Monogram Footer */

function MonogramFooter() {
  return (
    <footer className="monogram-footer">
      <div className="footer-inner">
        <CoupleMonogram className="footer-monogram" />
        <img
          src="/art/script-sanjay-krisha-white.webp"
          alt={`${wedding.groom.first} & ${wedding.bride.first}`}
          className="script-img-footer"
        />
        <p className="footer-meta">
          {wedding.headerDate} &nbsp;·&nbsp; {wedding.headerLocation}
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------- root */

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const [coverMounted, setCoverMounted] = useState(true);
  const [celebrating, setCelebrating] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wantMusicRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeInAudio = useCallback(
    (el: HTMLAudioElement) => {
      clearFade();
      const target = 0.6;
      try {
        el.volume = 0.12;
      } catch {
        return;
      }
      const step = (target - 0.12) / 14;
      fadeTimerRef.current = window.setInterval(() => {
        try {
          const next = Math.min(target, el.volume + step);
          el.volume = next;
          if (next >= target - 0.005) clearFade();
        } catch {
          clearFade();
        }
      }, 90);
    },
    [clearFade]
  );

  const startMusic = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    wantMusicRef.current = true;
    el.muted = false;
    fadeInAudio(el);
    const promise = el.play();
    if (promise) {
      promise
        .then(() => setMusicPlaying(true))
        .catch(() => {
          wantMusicRef.current = false;
          setMusicPlaying(false);
        });
    } else {
      setMusicPlaying(!el.paused);
    }
  }, [fadeInAudio]);

  const toggleMusic = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (!el.paused) {
      clearFade();
      wantMusicRef.current = false;
      el.pause();
      setMusicPlaying(false);
      return;
    }
    startMusic();
  }, [clearFade, startMusic]);

  useEffect(() => {
    const onVisibility = () => {
      const el = audioRef.current;
      if (!el) return;
      if (document.hidden) {
        clearFade();
        el.pause();
        setMusicPlaying(false);
      } else if (wantMusicRef.current) {
        fadeInAudio(el);
        el.play()
          .then(() => setMusicPlaying(true))
          .catch(() => setMusicPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearFade();
    };
  }, [clearFade, fadeInAudio]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", !opened);
    if (opened) window.scrollTo({ top: 0 });
  }, [opened]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/indian-wedding-classical.mp3"
        loop
        preload="auto"
        playsInline
      />

      {coverMounted && (
        <Cover
          onInteract={startMusic}
          onCelebrate={() => setCelebrating(true)}
          onOpen={() => setOpened(true)}
          onFinished={() => setCoverMounted(false)}
        />
      )}

      {opened && (
        <button
          type="button"
          className={`music-fab ${musicPlaying ? "is-playing" : ""}`}
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pause wedding music" : "Play wedding music"}
          aria-pressed={musicPlaying}
        >
          <MusicNote className="music-fab-icon" muted={!musicPlaying} />
        </button>
      )}

      <EntranceCelebration
        active={celebrating}
        onDone={() => setCelebrating(false)}
      />

      <div className="page-shell">
        <main className={`page ${opened ? "is-open" : ""}`}>
          <EstateHero />
          <WelcomeSection />
          <VenueShowcaseSection />
          <CelebrationDetailsSection />
          <KeepsakeFlatlaySection />
          <ScheduleAndTriptychSection />
          <CalendarSection />
          <LocationSection />
          <BlessingsSection />
          <MonogramFooter />
        </main>
      </div>
    </>
  );
}
