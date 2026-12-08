import { useEffect, useMemo, useRef, useState } from "react";
import { MdArrowBack, MdLocationOn } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { publicCatalogService } from "../../public-cache/publicData";
import "./TimeZones.css";

const TIME_ZONE_REGIONS = [
  {
    timeZone: "Asia/Kolkata",
    zoneLabel: "India Standard Time",
    regionName: "Kolkata",
    categoryCodes: [
      "REGION-CENTRAL", "REGION-SOUTH", "REGION-NORTHEAST", "REGION-WEST",
      "REGION-EAST", "REGION-NORTH", "REGION-ASIA",
    ],
  },
  {
    timeZone: "Europe/London",
    zoneLabel: "Greenwich Mean Time",
    regionName: "London",
    categoryCodes: ["REGION-EUROPE", "REGION-AFRICA"],
  },
  {
    timeZone: "America/New_York",
    zoneLabel: "Eastern Time",
    regionName: "New York",
    categoryCodes: ["REGION-NORTH-AMERICA", "REGION-SOUTH-AMERICA"],
  },
  {
    timeZone: "America/Los_Angeles",
    zoneLabel: "Pacific Time",
    regionName: "Los Angeles",
    categoryCodes: ["REGION-NORTH-AMERICA"],
  },
  {
    timeZone: "Asia/Tokyo",
    zoneLabel: "Japan Standard Time",
    regionName: "Tokyo",
    categoryCodes: ["REGION-ASIA", "REGION-ISLANDS", "REGION-OCEANIA", "REGION-ANTARCTICA"],
  },
];

function clockParts(timeZone, date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type) => Number(parts.find((item) => item.type === type)?.value || 0);
  return { hour: part("hour"), minute: part("minute"), second: part("second") };
}

function formattedTime(timeZone, date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function AnalogClock({ timeZone, now }) {
  const { hour, minute, second } = clockParts(timeZone, now);
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const minuteAngle = (minute + second / 60) * 6;
  const secondAngle = second * 6;

  return (
    <div className="timezone-clock" aria-hidden="true">
      <span className="timezone-clock__marker timezone-clock__marker--twelve">12</span>
      <span className="timezone-clock__marker timezone-clock__marker--three">3</span>
      <span className="timezone-clock__marker timezone-clock__marker--six">6</span>
      <span className="timezone-clock__marker timezone-clock__marker--nine">9</span>
      <span className="timezone-clock__hand timezone-clock__hand--hour" style={{ transform: `rotate(${hourAngle}deg)` }} />
      <span className="timezone-clock__hand timezone-clock__hand--minute" style={{ transform: `rotate(${minuteAngle}deg)` }} />
      <span className="timezone-clock__hand timezone-clock__hand--second" style={{ transform: `rotate(${secondAngle}deg)` }} />
      <span className="timezone-clock__pin" />
    </div>
  );
}

export default function TimeZones({ embedded = false }) {
  const navigate = useNavigate();
  const [now, setNow] = useState(() => new Date());
  const [categoryTree, setCategoryTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    publicCatalogService.getCategoryTree()
      .then((tree) => {
        if (!active) return;
        setCategoryTree(Array.isArray(tree) ? tree : []);
      })
      .catch(() => active && setCategoryTree([]))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const timeZones = useMemo(() => {
    return TIME_ZONE_REGIONS.reduce((resolved, definition) => {
      const availableCategories = categoryTree.flatMap((parent) => [parent, ...(parent.children || [])]);
      const categories = definition.categoryCodes
        .map((code) => availableCategories.find((item) => (item.code || item.categoryCode) === code))
        .filter(Boolean);
      if (!categories.length) return resolved;

      resolved.push({
        ...definition,
        categories,
      });
      return resolved;
    }, []);
  }, [categoryTree]);
  /* =========================================
   HOMEPAGE INFINITE CLOCK CAROUSEL
========================================= */

useEffect(() => {
  if (!embedded || loading || timeZones.length < 2) return;

  const row = carouselRef.current;
  if (!row) return;

  let animationId;
  let previousTime = 0;
  let remainder = 0;
  let loopWidth = 0;

  let isInteracting = false;
  let isHovering = false;
  let isFocused = false;
  let resumeAt = 0;

  const speed = 28;
  const resumeDelay = 1800;

  const measureLoop = () => {
    const first = row.children[0];
    const secondSet = row.children[timeZones.length];

    if (!first || !secondSet) return;

    const newWidth = secondSet.offsetLeft - first.offsetLeft;

    if (newWidth <= 0) return;

    if (Math.abs(newWidth - loopWidth) > 1) {
      loopWidth = newWidth;

      row.scrollLeft = loopWidth * 2;
    }
  };

  const normalizePosition = () => {
    if (!loopWidth) return;

    const position = row.scrollLeft;

    if (position < loopWidth || position >= loopWidth * 3) {
      const offset =
        ((position % loopWidth) + loopWidth) % loopWidth;

      row.scrollLeft = loopWidth * 2 + offset;
    }
  };

  const startInteraction = () => {
    isInteracting = true;
    resumeAt = performance.now() + resumeDelay;
    remainder = 0;
  };

  const stopInteraction = () => {
    isInteracting = false;
    resumeAt = performance.now() + resumeDelay;
  };

  const handleWheel = () => {
    resumeAt = performance.now() + resumeDelay;
  };

  const handleScroll = () => {
    if (isInteracting || performance.now() < resumeAt) {
      resumeAt = performance.now() + resumeDelay;
    }
  };

  const handleMouseEnter = () => {
    isHovering = true;
  };

  const handleMouseLeave = () => {
    isHovering = false;
    resumeAt = performance.now() + resumeDelay;
  };

  const handleFocus = (event) => {
    isFocused = event.target.matches(":focus-visible");
  };

  const handleBlur = (event) => {
    if (!row.contains(event.relatedTarget)) {
      isFocused = false;
    }
  };

  const animate = (timestamp) => {
    const delta = previousTime
      ? Math.min(timestamp - previousTime, 50)
      : 0;

    previousTime = timestamp;

    const canAutoScroll =
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  !isInteracting &&
  !isHovering &&
  !isFocused &&
  timestamp >= resumeAt &&
  loopWidth > 0;

    if (canAutoScroll) {
      normalizePosition();

      remainder += (speed * delta) / 1000;

      const movement = Math.floor(remainder);

      if (movement >= 1) {
        row.scrollLeft += movement;
        remainder -= movement;
      }
    } else {
      remainder = 0;

      /* Keep enough room for manual scrolling. */
      if (
        loopWidth > 0 &&
        (
          row.scrollLeft < loopWidth * 0.25 ||
          row.scrollLeft > loopWidth * 4
        )
      ) {
        normalizePosition();
      }
    }

    animationId = requestAnimationFrame(animate);
  };

  measureLoop();

  const resizeObserver = new ResizeObserver(measureLoop);
  resizeObserver.observe(row);

  row.addEventListener("pointerdown", startInteraction);
  window.addEventListener("pointerup", stopInteraction);
  window.addEventListener("pointercancel", stopInteraction);

  row.addEventListener("wheel", handleWheel, { passive: true });
  row.addEventListener("scroll", handleScroll, { passive: true });

  row.addEventListener("mouseenter", handleMouseEnter);
  row.addEventListener("mouseleave", handleMouseLeave);

  row.addEventListener("focusin", handleFocus);
  row.addEventListener("focusout", handleBlur);

  animationId = requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(animationId);
    resizeObserver.disconnect();

    row.removeEventListener("pointerdown", startInteraction);
    window.removeEventListener("pointerup", stopInteraction);
    window.removeEventListener("pointercancel", stopInteraction);

    row.removeEventListener("wheel", handleWheel);
    row.removeEventListener("scroll", handleScroll);

    row.removeEventListener("mouseenter", handleMouseEnter);
    row.removeEventListener("mouseleave", handleMouseLeave);

    row.removeEventListener("focusin", handleFocus);
    row.removeEventListener("focusout", handleBlur);
  };

}, [embedded, loading, timeZones.length]);


/* Repeat clocks only for homepage infinite scrolling */

const displayedTimeZones =
  embedded && timeZones.length > 1
    ? Array.from({ length: 5 }, () => timeZones).flat()
    : timeZones;

  return (
  <main
    className={`timezones-page ${
      embedded ? "timezones-page--embedded" : ""
    }`}
  >
    {embedded ? (
      <h2 className="timezones-home-heading">
        Explore The World By Time Zones
      </h2>
    ) : (
      <div className="timezones-page__header">
        <button
          className="timezones-back"
          type="button"
          onClick={() => navigate(-1)}
        >
          <MdArrowBack /> Back
        </button>

        <div>
          <p className="timezones-page__eyebrow">
            Live travel time
          </p>

          <h1>Explore packages by time zone</h1>

          <p>
            Choose an IANA time zone clock, then select a
            region to view its package collection.
          </p>
        </div>
      </div>
    )}

      {loading ? (
        <p className="timezones-state">Loading regional time zones…</p>
      ) : timeZones.length ? (
      <section
        className="timezones-grid"
        ref={embedded ? carouselRef : null}
        aria-label="Regional time zones"
        style={
          embedded
            ? { "--zone-count": timeZones.length }
            : undefined
        }
      >
        {displayedTimeZones.map((zone, index) => (
          <button
            className="timezone-card"
            key={`${zone.timeZone}-${index}`}
            tabIndex={
              !embedded ||
              timeZones.length < 2 ||
              (
                index >= timeZones.length * 2 &&
                index < timeZones.length * 3
              )
                ? 0
                : -1
            }
              type="button"
              onClick={() => navigate("/all-categories", {
                state: {
                  title: `${zone.regionName} regions`,
                  items: zone.categories,
                },
              })}
              aria-label={`View ${zone.regionName} regions for ${zone.zoneLabel}`}
            >
              <AnalogClock timeZone={zone.timeZone} now={now} />
              <span className="timezone-card__time">{formattedTime(zone.timeZone, now)}</span>
              <strong>{zone.regionName}</strong>
              <span>{zone.zoneLabel}</span>
              <small><MdLocationOn /> {zone.timeZone}</small>
            </button>
          ))}
        </section>
      ) : (
        <p className="timezones-state">No region categories are available for time-zone browsing yet.</p>
      )}
    </main>
  );
}
