"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Interest } from "./enquiry";
import { facts, locations, navigation, residences, zones, type Residence } from "./estate";
import { LeadForm, type CountryOption } from "./lead-form";
import { Pricing } from "./pricing";
import { VideoGallery } from "./video-gallery";
import { Gallery, Hero, SectionMotion } from "./motion";

function Heading({ first, second, id }: { first: string; second: string; id: string }) {
  return (
    <div className="section-heading mx-auto text-center" data-reveal>
      <div className="heading-ornament flex items-center justify-center" aria-hidden="true">
        <i />
        <img src="/media/piller.svg" alt="" width="52" height="30" />
        <i />
      </div>
      <h2 id={id} className="font-light">
        <span className="block">{first}</span>
        <span className="heading-accent block">{second}</span>
      </h2>
      <div className="heading-rule mx-auto" aria-hidden="true" />
    </div>
  );
}

function Header({ onEnquire }: { onEnquire: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const setNav = () => setScrolled(window.scrollY > 80);
    setNav();
    window.addEventListener("scroll", setNav, { passive: true });
    return () => window.removeEventListener("scroll", setNav);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0" data-scrolled={scrolled || menuOpen}>
        <div className="shell nav-inner flex items-center justify-between">
          <a href="#hero" className="nav-brand shrink-0" aria-label="Back to top" onClick={() => setMenuOpen(false)}>
            <img src="/media/header-logo-suncity.png" alt="Casagrand Suncity Phase 3" />
          </a>
          <nav className="desktop-nav items-center" aria-label="Primary">
            {navigation.map(([title, section]) => (
              <a key={section} href={`#${section}`}>
                {title}
              </a>
            ))}
          </nav>
          <button
            ref={menuButton}
            className="menu-toggle shrink-0"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
          <button
            type="button"
            className="button button-gold nav-enquiry shrink-0"
            onClick={() => {
              setMenuOpen(false);
              onEnquire();
            }}
          >
            Enquire
          </button>
        </div>
      </header>
      <div id="mobile-menu" className="mobile-menu fixed inset-0" data-open={menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile">
          {navigation.map(([title, section], index) => (
            <a key={section} href={`#${section}`} onClick={() => setMenuOpen(false)}>
              <span aria-hidden="true">0{index + 1}</span>
              {title}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="button button-gold mt-[34px] w-full"
          onClick={() => {
            setMenuOpen(false);
            onEnquire();
          }}
        >
          Enquire Now
        </button>
      </div>
    </>
  );
}

function ResidenceDetails({ residence, onPricing }: { residence: Residence; onPricing: () => void }) {
  return (
    <>
      <p className="residence-tag">{residence.tag}</p>
      <h3 className="residence-title">{residence.name}</h3>
      {/* <div className="residence-row flex items-center justify-between">
        <span>Carpet Area</span>
        <b>{residence.area}</b>
      </div> */}
      <div className="residence-row flex items-center justify-between">
        <span>Pricing</span>
        <button
          type="button"
          className="residence-price"
          aria-label={`Enquire about ${residence.name} pricing`}
          onClick={onPricing}
        >
          On Request
        </button>
      </div>
    </>
  );
}

function Amenities() {
  const [active, setActive] = useState(1);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const target = {
      ArrowRight: (index + 1) % zones.length,
      ArrowDown: (index + 1) % zones.length,
      ArrowLeft: (index + zones.length - 1) % zones.length,
      ArrowUp: (index + zones.length - 1) % zones.length,
      Home: 0,
      End: zones.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    buttons.current[target]?.focus();
  }

  return (
    <section id="zones" className="section-space zones-section bg-ivory" aria-labelledby="zones-title">
      <div className="shell">
        <Heading id="zones-title" first="A world of leisure," second="beautifully curated." />
        <div className="amenities-grid grid">
          <div className="amenity-panels flex" role="tablist" aria-label="Landscape zones">
            {zones.map(({ label, image, alt }, index) => (
              <button
                key={label}
                ref={(el) => {
                  buttons.current[index] = el;
                }}
                id={`zone-tab-${index}`}
                type="button"
                role="tab"
                aria-label={label}
                aria-selected={active === index}
                aria-controls={`zone-content-${index}`}
                tabIndex={active === index ? 0 : -1}
                className="amenity-panel relative flex items-end overflow-hidden text-left"
                onClick={() => setActive(index)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                <img
                  src={`/media/${image}`}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="amenity-scrim absolute inset-0" />
                <span className="amenity-index absolute inset-x-0 text-center" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="amenity-label relative">{label}</span>
              </button>
            ))}
          </div>
          <div className="amenity-details flex items-center">
            {zones.map(({ label, amenities }, index) => (
              <div
                key={label}
                id={`zone-content-${index}`}
                role="tabpanel"
                aria-labelledby={`zone-tab-${index}`}
                hidden={active !== index}
              >
                <p className="amenity-count flex items-baseline">
                  <b>{amenities.length}</b>
                  <span>Curated experiences</span>
                </p>
                <ul className="amenity-chips flex flex-wrap">
                  {amenities.map((amenity) => (
                    <li key={amenity}>{amenity}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="estate-footer bg-ivory">
      <div className="shell">
        <div className="footer-grid grid items-start">
          <div>
            <span className="footer-label">Site Address</span>
            <p className="footer-address">Kelambakkam-Vandalur Main Road</p>
            <a className="footer-phone" href="tel:+917823942551">
              +91 7823942551
            </a>
          </div>
          <img
            className="footer-logo mx-auto"
            src="/media/logo-t.png"
            alt="Casagrand Suncity Phase 3"
            width="812"
            height="425"
            loading="lazy"
          />
          <div>
            <span className="footer-label">RERA number</span>
            <p className="footer-rera">
              TN/35/Building/0053/2024
              <br />
              <a href="https://www.rera.tn.gov.in" target="_blank" rel="noreferrer">
                www.rera.tn.gov.in
              </a>
            </p>
          </div>
        </div>
        <div className="footer-copy">Copyright © 2026 All rights reserved</div>
        <p className="footer-disclosure">
          I authorize Casagrand and its representatives to Call, SMS, Email or WhatsApp me to provide information about their
          products and offers. This consent overrides any registration for DNC / NDNC.
        </p>
      </div>
    </footer>
  );
}

export function Landing({ countries }: { countries: CountryOption[] }) {
  const [residence, setResidence] = useState<Residence | null>(null);
  const [enquiry, setEnquiry] = useState<{ interest: Interest; apartment?: string } | null>(null);
  const leadDialog = useRef<HTMLDialogElement>(null);
  const residenceDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = residenceDialog.current;
    if (residence && dialog && !dialog.open) dialog.showModal();
  }, [residence]);

  useEffect(() => {
    const dialog = leadDialog.current;
    if (enquiry && dialog && !dialog.open) dialog.showModal();
  }, [enquiry]);

  function openEnquiry(interest: Interest, apartment?: string) {
    residenceDialog.current?.close();
    setEnquiry({ interest, apartment });
  }

  return (
    <>
      <SectionMotion />
      <Header onEnquire={() => openEnquiry("general")} />
      <main>
        <Hero />
        <section id="hero-after" className="section-space bg-white text-center">
          <div className="shell">
            <h2 className="intro-title mx-auto max-w-[20ch] font-light" data-reveal>
              CHENNAI’S GREATEST <span className="text-brass">LIVING EXPERIENCE</span>
            </h2>
            <p className="intro-copy mx-auto max-w-[56ch] text-ink-soft" data-reveal>
              THE LIFE THAT YOU WILL GET HERE, YOU WILL NOT GET ANYWHERE ELSE!
            </p>
            <div className="intro-actions flex flex-wrap justify-center gap-3.5" data-reveal>
              <button type="button" className="button button-outline" onClick={() => openEnquiry("general")}>
                Let’s Connect
              </button>
              <button type="button" className="button button-outline" onClick={() => openEnquiry("brochure")}>
                Download Brochure
              </button>
            </div>
          </div>
        </section>

        <section id="overview" className="section-space bg-ivory" aria-labelledby="overview-title">
          <div className="shell">
            <div className="overview-grid grid items-start">
              <div className="text-center">
                <Heading id="overview-title" first="First of its class," second="Last of its kind" />
                <p className="overview-copy mx-auto max-w-[46ch] font-light text-ink-soft" data-reveal>
                  The first ever township of Casagrand, that brings together a never before living experience with
                  state-of-the-art amenities and features. These thoughtfully designed homes will bring luxury to every door step.
                  This beautifully crafted Roman style community is truly an architectural marvel with a resortlike ambience. The
                  township hosts an International school, an entertainment/shopping mall and a clinic, keeping in mind every
                  convenience that could be brought closer to you. Presenting a world where everything you’ve ever wanted in a
                  home becomes a reality.
                </p>
              </div>
              <div className="overview-image relative overflow-hidden" data-reveal>
                <img
                  src="/media/img-11.jpg"
                  alt="Neoclassical colonnade at the Maitri Park clubhouse arrival"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <dl className="facts grid text-center">
              {facts.map(([title, label]) => (
                <div key={title} className="fact flex flex-col items-center" data-reveal>
                  <dt>{title}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Pricing />

        <VideoGallery />

        <section id="residences" className="section-space bg-bone" aria-labelledby="residences-title">
          <div className="shell">
            <Heading id="residences-title" first="Every residence is a masterpiece," second="primed for a life of distinction." />
            <div className="residence-grid grid">
              {residences.map((item) => (
                <article
                  className="residence-card relative isolate flex flex-col justify-end overflow-hidden"
                  key={item.name}
                  data-reveal
                >
                  <img
                    src={`/media/${item.image}`}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="residence-image absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="residence-shade absolute inset-0" />
                  <button
                    type="button"
                    className="residence-trigger absolute inset-0"
                    aria-label={`View ${item.name} residence`}
                    onClick={() => setResidence(item)}
                  >
                    <span className="residence-cta absolute">View Residence →</span>
                  </button>
                  <div className="residence-card-details pointer-events-none relative">
                    <ResidenceDetails residence={item} onPricing={() => openEnquiry("pricing", item.name)} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Amenities />

        <div className="gallery-intro bg-ivory text-center">
          <div className="shell">
            <Heading id="moments-title" first="Where every journey finds" second="its first welcome." />
            <p className="gallery-hint inline-flex items-center gap-3 text-ink-soft">
              <span className="gallery-hint-desktop">Scroll to travel</span>
              <span className="gallery-hint-mobile">Swipe to travel</span>
              <span className="text-brass" aria-hidden="true">
                ⟶
              </span>
            </p>
          </div>
        </div>
        <Gallery />
        <section id="location" className="section-space bg-ivory" aria-labelledby="location-title">
          <div className="shell">
            <Heading id="location-title" first="A location that claims" second="the finest for you." />
            <div className="location-grid grid items-start">
              <dl className="location-list">
                {locations.map(([name, travelTime]) => (
                  <div key={name} className="location-row flex items-center justify-between gap-[18px]" data-reveal>
                    <dt>{name}</dt>
                    <dd>{travelTime}</dd>
                  </div>
                ))}
              </dl>
              {/* <a
                className="location-map relative block overflow-hidden"
                href="https://www.google.com/maps/search/?api=1&query=Hiranandani%20Maitri%20Park%2C%20Chembur%2C%20Mumbai"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Hiranandani Maitri Park in Google Maps"
                data-reveal
              >
                <img
                  src="/media/location-map.jpg"
                  alt="Hiranandani Maitri Park location map in Chembur, Mumbai"
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                />
                <span className="map-badge absolute">Open in Google Maps ↗</span>
              </a> */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4786.581683628805!2d80.15090099999999!3d12.8402177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52591eac531625%3A0x7ae38819678ea3a2!2sCasagrand%20Suncity!5e1!3m2!1sen!2sin!4v1797313393189!5m2!1sen!2sin"
                className="max-w-full"
                title="Casagrand Suncity location"
                width="600"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>
        </section>

        <section id="enquire" className="enquiry-section grid bg-gold-panel" aria-labelledby="enquiry-title">
          <div className="enquiry-image relative overflow-hidden">
            <img
              src="/media/enquire-bg-2.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="enquiry-side flex items-center justify-center">
            <div className="enquiry-card" data-reveal>
              <h2 id="enquiry-title" className="enquiry-title font-light">
                Get in touch for more information
              </h2>
              <LeadForm countries={countries} />
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <dialog
        ref={residenceDialog}
        className="residence-dialog"
        aria-label="Residence preview"
        onClose={() => setResidence(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) residenceDialog.current?.close();
        }}
      >
        {residence && (
          <>
            <img
              className="residence-preview-image pointer-events-none absolute inset-0 w-full object-cover"
              src={`/media/${residence.image}`}
              alt={residence.alt}
            />
            <div className="residence-preview-shade pointer-events-none absolute inset-0" />
            <div className="residence-preview-details absolute">
              <ResidenceDetails residence={residence} onPricing={() => openEnquiry("pricing", residence.name)} />
            </div>
            <button
              type="button"
              className="dialog-close residence-close absolute"
              aria-label="Close residence preview"
              onClick={() => residenceDialog.current?.close()}
            >
              ✕
            </button>
          </>
        )}
      </dialog>

      <dialog
        ref={leadDialog}
        className="lead-dialog"
        aria-label="Register your interest"
        onClose={() => setEnquiry(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) leadDialog.current?.close();
        }}
      >
        <div className="lead-dialog-content relative bg-gold-panel">
          <button
            type="button"
            className="dialog-close lead-close absolute"
            aria-label="Close enquiry form"
            onClick={() => leadDialog.current?.close()}
          >
            ✕
          </button>
          {enquiry && <LeadForm countries={countries} popup {...enquiry} />}
        </div>
      </dialog>
    </>
  );
}
