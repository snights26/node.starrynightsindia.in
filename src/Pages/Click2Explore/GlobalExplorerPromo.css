/* =========================================
   PREMIUM GLOBAL EXPLORER
========================================= */

.global-explorer-promo {
  width: min(1300px, calc(100% - 48px));
  min-height: 76px;

  margin: 12px auto 24px;
  padding: 14px 20px;

  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;

  box-sizing: border-box;

  border: 1px solid var(--app-border);
  border-radius: 14px;

  background:
    linear-gradient(
      110deg,
      rgba(229, 9, 20, 0.07),
      transparent 45%
    ),
    var(--app-card);

  color: var(--app-text);
  text-decoration: none;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);

  cursor: pointer;

  transition:
    border-color 0.25s ease,
    background 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
}

/* =========================================
   MAP ICON
========================================= */

.global-explorer-promo__icon {
  width: 46px;
  height: 46px;

  display: grid;
  place-items: center;

  border-radius: 12px;

  background: rgba(229, 9, 20, 0.10);
  border: 1px solid rgba(229, 9, 20, 0.25);

  color: var(--app-accent);
  font-size: 24px;

  transition: 0.25s ease;
}

/* =========================================
   TITLE
========================================= */

.global-explorer-promo__copy {
  min-width: 0;
}

.global-explorer-promo__copy h2 {
  margin: 0;

  color: var(--app-text);
  font-size: clamp(18px, 1.8vw, 28px);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

/* =========================================
   PREMIUM ARROW
========================================= */

.global-explorer-promo__arrow {
  width: 36px;
  height: 36px;

  display: grid;
  place-items: center;

  border-radius: 50%;
  border: 1px solid var(--app-border);

  color: var(--app-text-muted);
  font-size: 20px;

  transition: 0.25s ease;
}

/* =========================================
   DESKTOP HOVER
========================================= */

@media (hover: hover) {

  .global-explorer-promo:hover {
    border-color: rgba(229, 9, 20, 0.6);

    box-shadow:
      0 8px 28px rgba(0, 0, 0, 0.2),
      0 0 20px rgba(229, 9, 20, 0.08);

    transform: translateY(-2px);
  }

  .global-explorer-promo:hover
  .global-explorer-promo__icon {
    background: var(--app-accent);
    color: #fff;
  }

  .global-explorer-promo:hover
  .global-explorer-promo__arrow {
    color: var(--app-accent);
    border-color: var(--app-accent);
    transform: translate(2px, -2px);
  }

}

/* KEYBOARD ACCESSIBILITY */

.global-explorer-promo:focus-visible {
  outline: 2px solid var(--app-accent);
  outline-offset: 4px;
}

/* =========================================
   MOBILE RESPONSIVE
========================================= */

@media (max-width: 768px) {

  .global-explorer-promo {
    width: calc(100% - 24px);
    min-height: 68px;

    margin: 8px auto 20px;
    padding: 12px;

    grid-template-columns:
      auto minmax(0, 1fr) auto;

    align-items: center;
    gap: 12px;

    border-radius: 12px;
  }

  .global-explorer-promo__icon {
    width: 38px;
    height: 38px;
    font-size: 20px;
    border-radius: 10px;
  }

  .global-explorer-promo__copy h2 {
    font-size: 15px;
    font-weight: 600;
    line-height: 1.3;
  }

  .global-explorer-promo__arrow {
    width: 30px;
    height: 30px;
    font-size: 17px;
  }

}

/* =========================================
   SMALL MOBILE
========================================= */

@media (max-width: 380px) {

  .global-explorer-promo {
    padding: 10px;
    gap: 10px;
  }

  .global-explorer-promo__copy h2 {
    font-size: 14px;
  }

}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {

  .global-explorer-promo,
  .global-explorer-promo__icon,
  .global-explorer-promo__arrow {
    transition: none;
  }

  .global-explorer-promo:hover,
  .global-explorer-promo:hover
  .global-explorer-promo__arrow {
    transform: none;
  }

}
