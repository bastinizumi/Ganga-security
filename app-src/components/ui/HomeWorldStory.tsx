import React from 'react';
import { BrandLogo } from '../common/BrandLogo';
import {
  BUSINESS_INFO,
  CLIENTS_DATA,
  SERVICES_DATA,
  ZONES_DATA
} from '../../data/siteData';
import type { ClientItem, RouteId } from '../../state/worldTypes';
import { TiltCard3D } from './TiltCard3D';
import { ContactControlSection } from './ContactControlSection';

interface HomeWorldStoryProps {
  activeZoneId: string;
  onSelectZone: (zoneId: string) => void;
  onNavigate: (route: RouteId, wpIdx?: number, preServices?: string[]) => void;
  onSelectClient: (client: ClientItem) => void;
}

export const HomeWorldStory: React.FC<HomeWorldStoryProps> = ({
  activeZoneId,
  onSelectZone,
  onNavigate,
  onSelectClient
}) => {
  const currentZone = ZONES_DATA.find((z) => z.id === activeZoneId) || ZONES_DATA[0];

  return (
    <div className="home-world-chapters">
      {/* ====================================================================
          SCENE 01 — EXTERIOR HQ (0% - 14%) — Center & Roof Logo Unobstructed
          ==================================================================== */}
      <section className="world-chapter chapter-hero" id="scene-01-hq" data-scene-idx="0">
        <div className="container chapter-split cinema-hero-split">
          <div className="glass-hero-panel cinema-glass-card">
            <div className="eyebrow-pill">
              <span className="dot-live" />
              <span>{BUSINESS_INFO.tagline}</span>
            </div>

            <h1 className="hero-title">
              Trusted Security &amp; <span className="text-blue">Manpower Solutions</span> Across Chennai
            </h1>

            <p className="hero-desc">
              Professional security and workforce solutions for residential communities, corporate spaces, hospitals,
              builders, IT campuses and event venues.
            </p>

            <div className="discipline-chips">
              <span>Men &amp; Women Security Guards</span>
              <span>Housekeeping Staff</span>
              <span>Executive Bouncers</span>
              <span>Corporate &amp; Builder Staffing</span>
            </div>

            <div className="hero-cta-row">
              <button type="button" className="btn btn-primary btn-lg" onClick={() => onNavigate('contact', 6)}>
                Request Free Site Quote →
              </button>
              <button type="button" className="btn btn-outline btn-lg" onClick={() => onNavigate('services', 3)}>
                Explore Services
              </button>
            </div>

            <div className="hero-highlights">
              <div className="hl-item">
                <strong>24/7</strong>
                <span>Vigilant Shifts</span>
              </div>
              <div className="hl-item">
                <strong>Men &amp; Women</strong>
                <span>Trained Guards</span>
              </div>
              <div className="hl-item">
                <strong>365 Days</strong>
                <span>Reliable Backup</span>
              </div>
            </div>
          </div>

          {/* Bottom-Right Proprietor Badge + Scroll Prompt keeping Center HQ Building Wide Open */}
          <div className="hero-right-anchor">
            <div className="cinema-scroll-hint">
              <span className="hint-dot" />
              <span>Scroll Slowly Forward &amp; Back to Explore HQ ↓</span>
            </div>
            <div className="hero-float-card">
              <div className="hfc-emblem">
                <BrandLogo emblemOnly className="emblem-svg" />
              </div>
              <div>
                <span className="hfc-kicker">PROPRIETOR</span>
                <strong>{BUSINESS_INFO.proprietor}</strong>
                <small>Ganga Security Services</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 06 CONTINUOUS ROYAL-BLUE MARQUEE */}
      <div className="brand-strip" aria-label="Clients and Core Services Highlight">
        <div className="strip-track">
          <span>Puttaparthi Sai Baba Temple</span><span className="sep">&bull;</span>
          <span>Khurunji Builders</span><span className="sep">&bull;</span>
          <span>Bhoomi Builders</span><span className="sep">&bull;</span>
          <span>Anand Tech Verse</span><span className="sep">&bull;</span>
          <span>BMG Mahal</span><span className="sep">&bull;</span>
          <span>Shivasunder Hospital</span><span className="sep">&bull;</span>
          <span>Security Guards &bull; Housekeeping &bull; Bouncers &bull; Corporate Staffing &bull; Builder Staffing</span><span className="sep">&bull;</span>
          <span>Puttaparthi Sai Baba Temple</span><span className="sep">&bull;</span>
          <span>Khurunji Builders</span><span className="sep">&bull;</span>
          <span>Bhoomi Builders</span><span className="sep">&bull;</span>
          <span>Anand Tech Verse</span><span className="sep">&bull;</span>
          <span>BMG Mahal</span><span className="sep">&bull;</span>
          <span>Shivasunder Hospital</span><span className="sep">&bull;</span>
          <span>Security Guards &bull; Housekeeping &bull; Bouncers &bull; Corporate Staffing &bull; Builder Staffing</span><span className="sep">&bull;</span>
        </div>
      </div>

      {/* ====================================================================
          SCENE 02 — OFFICERS WALKING APPROACH (14% - 30%) — Center Guards Clear
          ==================================================================== */}
      <section className="world-chapter chapter-cinema-side" id="scene-02-guards" data-scene-idx="1">
        <div className="container chapter-right-card">
          <TiltCard3D className="glass-stage-card compact-side-card">
            <span className="section-tag">SCENE 02 &bull; ENTRANCE PROTOCOL</span>
            <h2 className="section-title">
              Professional Security Personnel. <span className="text-blue">Verified Teams.</span>
            </h2>
            <p className="section-sub" style={{ marginBottom: 16 }}>
              Trained Indian male and lady security officers managing access control, visitor etiquette, and 24/7
              premises vigilance.
            </p>
            <div className="personnel-highlights">
              <div className="personnel-badge">
                <img src="./assets/images/gss-guard-portrait.jpg" alt="Ganga uniformed security guard" />
                <div>
                  <strong>Reliable Deployment</strong>
                  <span>24/7 Supervised Posts</span>
                </div>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('security-guards')}>
                Meet Security Division →
              </button>
            </div>
          </TiltCard3D>
        </div>
      </section>

      {/* ====================================================================
          SCENE 03 — COMMAND CENTER & HOLOGRAPHIC SHIELD (30% - 48%)
          ==================================================================== */}
      <section className="world-chapter chapter-cinema-bottom" id="scene-03-command" data-scene-idx="2">
        <div className="container">
          <div className="command-glass-overlay">
            <div className="command-head-row">
              <div>
                <span className="section-tag">SCENE 03 &bull; 360&deg; ADYAR SUPERVISION</span>
                <h2 className="section-title">Command Center &amp; <span className="text-blue">Live Supervision</span></h2>
              </div>
              <div className="command-badges-pair">
                <span className="cmd-pill">360&deg; Adyar Supervision</span>
                <span className="cmd-pill">24/7 Standby Relievers</span>
              </div>
            </div>

            <div className="command-4-row">
              <TiltCard3D className="pillar-card">
                <div className="pillar-icon">01</div>
                <h4>Background Vetted Personnel</h4>
                <p>Aadhaar ID, residence check, and reference verification prior to posting.</p>
              </TiltCard3D>
              <TiltCard3D className="pillar-card">
                <div className="pillar-icon">02</div>
                <h4>Men &amp; Women Teams</h4>
                <p>Dedicated male and female officers for visitor, residential &amp; hospital care.</p>
              </TiltCard3D>
              <TiltCard3D className="pillar-card">
                <div className="pillar-icon">03</div>
                <h4>Zero Unmanned Posts</h4>
                <p>Adyar HQ reliever pool providing 365-day continuous post manning.</p>
              </TiltCard3D>
              <TiltCard3D className="pillar-card">
                <div className="pillar-icon">04</div>
                <h4>Day &amp; Night Check-Ins</h4>
                <p>Supervisor patrols, gate register audits, and direct Proprietor oversight.</p>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 04 — FOUR MONUMENTAL SERVICE PORTALS (48% - 66%)
          ==================================================================== */}
      <section className="world-chapter chapter-cinema-bottom" id="scene-04-portals" data-scene-idx="3">
        <div className="container">
          <div className="glass-band-header">
            <div>
              <span className="section-tag">SCENE 04 &bull; FOUR CORE DIVISIONS</span>
              <h2 className="section-title">Specialized <span className="text-blue">Manpower Portals</span></h2>
            </div>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => onNavigate('services', 3)}>
              Explore All Divisions →
            </button>
          </div>

          <div className="preview-grid-4">
            {SERVICES_DATA.map((srv) => (
              <TiltCard3D key={srv.id} className="preview-card led-hover-card" onClick={() => onNavigate(srv.route)}>
                <div className="mini-shape-thumb">
                  <img src={srv.image} alt={srv.imageAlt} />
                  <span className="card-num-chip">{srv.num}</span>
                </div>
                <h3>{srv.title}</h3>
                <p>{srv.summary}</p>
                <span className="card-arrow-link">Explore Service →</span>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 05 — TRUSTED CLIENT ARCHITECTURE GALLERY (66% - 82%)
          ==================================================================== */}
      <section className="world-chapter chapter-cinema-bottom" id="scene-05-clients" data-scene-idx="4">
        <div className="container">
          <div className="glass-band-header">
            <div>
              <span className="section-tag">SCENE 05 &bull; CHENNAI LANDMARKS</span>
              <h2 className="section-title">Trusted Across <span className="text-blue">Chennai Landmarks</span></h2>
            </div>
            <button type="button" className="btn btn-outline btn-lg" onClick={() => onNavigate('clients', 4)}>
              View Full Gallery →
            </button>
          </div>

          <div className="preview-grid-3">
            {CLIENTS_DATA.map((c) => (
              <TiltCard3D key={c.id} className="preview-card led-hover-card" onClick={() => onSelectClient(c)}>
                <div className={`mini-shape-thumb ${c.isLogo ? 'is-logo-box' : ''}`}>
                  <img src={c.image} alt={c.name} />
                </div>
                <span className="client-badge">{c.badge}</span>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 06 — CHENNAI SKYLINE & OPERATIONS (82% - 92%)
          ==================================================================== */}
      <section className="world-chapter chapter-cinema-bottom" id="scene-06-chennai" data-scene-idx="5">
        <div className="container">
          <div className="city-hud-overlay">
            <div className="city-hud-left">
              <span className="section-tag">SCENE 06 &bull; SERVICE COVERAGE ZONES</span>
              <h2 className="section-title">Active Deployment <span className="text-blue">Across Chennai</span></h2>
              <p className="section-sub">
                Operated from our Adyar HQ across 8 high-priority Chennai service coverage zones — tap any location
                below or inside the 3D city map to focus dispatch details.
              </p>

              <div className="map-zones-grid">
                {ZONES_DATA.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    className={`map-zone-btn ${activeZoneId === z.id ? 'active' : ''}`}
                    onClick={() => onSelectZone(z.id)}
                  >
                    {z.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="map-hud-detail glass-stage-card">
              <span className="section-tag">{currentZone.tag}</span>
              <h4>{currentZone.title}</h4>
              <p>{currentZone.desc}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('contact', 6)}
              >
                Request Guards in {currentZone.name.replace(' HQ', '')} →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 07 — CONTACT CONTROL ROOM (90% - 100%)
          ==================================================================== */}
      <section className="world-chapter chapter-contact" id="scene-07-contact" data-scene-idx="6">
        <div className="container">
          <div className="control-room-banner">
            <span className="section-tag">SCENE 07 &bull; ADYAR COMMAND CONTROL DESK</span>
            <h2 className="section-title">Ready for Punctual <span className="text-blue">Deployment &amp; Supervision</span></h2>
          </div>
          <ContactControlSection preselectedZone={currentZone.name} />
        </div>
      </section>
    </div>
  );
};
