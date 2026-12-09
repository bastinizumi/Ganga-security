import React from 'react';
import { BUSINESS_INFO, CLIENTS_DATA, SERVICES_DATA } from '../../data/siteData';
import type { ClientItem, RouteId } from '../../state/worldTypes';
import { TiltCard3D } from './TiltCard3D';
import { ContactControlSection } from './ContactControlSection';

interface SubpageProps {
  onNavigate: (route: RouteId, wpIdx?: number, preServices?: string[]) => void;
}

export const ServicesOverviewSubpage: React.FC<SubpageProps> = ({ onNavigate }) => (
  <div className="subpage-shell">
    <section className="glass-page-hero">
      <div className="container">
        <div className="breadcrumb">
          <button type="button" onClick={() => onNavigate('home', 0)}>Home</button>
          <span>/</span>
          <span>Our Services</span>
        </div>
        <span className="section-tag">FOUR SPECIALIZED DIVISIONS</span>
        <h1 className="page-hero-title">Complete Manpower &amp; <span className="text-blue">Protection Portals</span></h1>
        <p className="page-hero-sub">Tailored security guards, housekeeping staff, executive bouncers, and corporate builder staffing across Chennai with 24/7 Adyar HQ supervision.</p>
      </div>
    </section>

    <section className="section-surface">
      <div className="container services-list">
        {SERVICES_DATA.map((s, idx) => (
          <div key={s.id} className={`service-row ${idx % 2 === 1 ? 'service-row-reverse' : ''}`}>
            <TiltCard3D className="service-visual-wrap" onClick={() => onNavigate(s.route)}>
              <div className={`shape-frame ${idx === 0 ? 'shape-arch' : idx === 1 ? 'shape-leaf' : idx === 2 ? 'shape-chamfer' : 'shape-slant'}`}>
                <img src={s.image} alt={s.imageAlt} />
              </div>
              <span className="shape-num-badge">{s.num}</span>
            </TiltCard3D>
            <div className="service-content">
              <span className="service-kicker">{s.kicker}</span>
              <h3>{s.title}</h3>
              <p>{s.detailDesc}</p>
              <ul className="check-list">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="service-cta-group">
                <button type="button" className="btn btn-primary btn-lg" onClick={() => onNavigate(s.route)}>
                  Explore {s.shortTitle} Portal →
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-lg"
                  onClick={() => onNavigate('contact', 6, s.checkboxValues)}
                >
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const AboutSubpage: React.FC<SubpageProps> = ({ onNavigate }) => (
  <div className="subpage-shell">
    <section className="glass-page-hero">
      <div className="container">
        <div className="breadcrumb">
          <button type="button" onClick={() => onNavigate('home', 0)}>Home</button>
          <span>/</span>
          <span>About Us</span>
        </div>
        <span className="section-tag">PROPRIETOR-LED EXCELLENCE</span>
        <h1 className="page-hero-title">Chettinad Roots to <span className="text-blue">Modern Chennai Standards</span></h1>
        <p className="page-hero-sub">Headquartered at L.B. Road, Adyar, Chennai — combining traditional integrity with vigilant, supervised deployment across every residential, medical, spiritual, and corporate post.</p>
      </div>
    </section>

    <section className="section-surface">
      <div className="container service-row">
        <TiltCard3D className="service-visual-wrap">
          <div className="shape-frame shape-arch">
            <img src="./assets/images/gss-guard-portrait.jpg" alt="Uniformed Ganga Security Services officer on duty" />
          </div>
          <span className="shape-num-badge">HQ</span>
        </TiltCard3D>
        <div className="service-content">
          <span className="service-kicker">PROPRIETOR-LED ACCOUNTABILITY</span>
          <h3>Led Directly by {BUSINESS_INFO.proprietor}</h3>
          <p>From our Adyar head office ({BUSINESS_INFO.addressLine}), Proprietor <strong>{BUSINESS_INFO.proprietor}</strong> oversees vetting, grooming, shift rostering, and on-site supervisor inspections so no post stays unmonitored.</p>
          <ul className="check-list">
            <li>Verified Aadhaar ID, Local Residence &amp; Reference Screening</li>
            <li>Both Trained Male Guards &amp; Female Lady Security Officers</li>
            <li>Guaranteed Standby Reliever Pool for 365-Day Continuity</li>
          </ul>
          <div className="proprietor-card">
            <div className="prop-avatar">GR</div>
            <div>
              <span className="prop-role">PROPRIETOR</span>
              <strong>{BUSINESS_INFO.proprietor}</strong>
              <small>{BUSINESS_INFO.brand} &bull; {BUSINESS_INFO.addressLine}</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section-surface section-heritage">
      <div className="container">
        <div className="section-header center">
          <span className="heritage-pill-tag">CHETTINAD ROOTS TO MODERN CHENNAI STANDARDS</span>
          <h2 className="section-title">How We Maintain <span className="text-blue">Consistent Discipline</span></h2>
        </div>

        <div className="about-pillars">
          <TiltCard3D className="pillar-card">
            <div className="pillar-icon">01</div>
            <h4>Background Vetted Personnel</h4>
            <p>ID verification, address checks, and reference screening completed before posting any guard, housekeeper, or bouncer.</p>
          </TiltCard3D>
          <TiltCard3D className="pillar-card">
            <div className="pillar-icon">02</div>
            <h4>Men &amp; Women Teams</h4>
            <p>Both trained male officers and lady security personnel deployed across apartments, temples, hospitals, and corporate receptions.</p>
          </TiltCard3D>
          <TiltCard3D className="pillar-card">
            <div className="pillar-icon">03</div>
            <h4>Zero Unmanned Posts</h4>
            <p>Dedicated Adyar standby reliever pool eliminating shift gaps across weekends, festivals, and emergencies.</p>
          </TiltCard3D>
          <TiltCard3D className="pillar-card">
            <div className="pillar-icon">04</div>
            <h4>Day &amp; Night Check-Ins</h4>
            <p>Scheduled supervisor spot visits, visitor log audits, clean uniforms, and bilingual Tamil &amp; English etiquette.</p>
          </TiltCard3D>
        </div>

        <div className="heritage-metrics-strip">
          <div className="heritage-metric-card"><strong>24/7</strong><span>Continuous Guard Supervision</span></div>
          <div className="heritage-metric-card"><strong>6+</strong><span>Major Chennai Client Sites</span></div>
          <div className="heritage-metric-card"><strong>8+</strong><span>Active Zone Hubs</span></div>
          <div className="heritage-metric-card"><strong>365d</strong><span>Standby Reliever Continuity</span></div>
        </div>
      </div>
    </section>
  </div>
);

export const ClientsSubpage: React.FC<{
  onNavigate: (route: RouteId, wpIdx?: number) => void;
  onSelectClient: (c: ClientItem) => void;
}> = ({ onNavigate, onSelectClient }) => (
  <div className="subpage-shell">
    <section className="glass-page-hero">
      <div className="container">
        <div className="breadcrumb">
          <button type="button" onClick={() => onNavigate('home', 0)}>Home</button>
          <span>/</span>
          <span>Trusted Clients</span>
        </div>
        <span className="section-tag">OUR ESTEEMED CHENNAI LANDMARKS</span>
        <h1 className="page-hero-title">Trusted Across <span className="text-blue">Chennai Landmarks</span></h1>
        <p className="page-hero-sub">Delivering dependable guarding, bouncers, and housekeeping teams across spiritual, residential, commercial, event banquet, healthcare, and technology properties.</p>
      </div>
    </section>

    <section className="section-surface">
      <div className="container clients-shaped-grid">
        {CLIENTS_DATA.map((c) => (
          <TiltCard3D key={c.id} className="client-shaped-card" onClick={() => onSelectClient(c)}>
            <div className={`client-shape-box c-shape-${c.archetype} ${c.isLogo ? 'is-logo-box' : ''}`}>
              <img src={c.image} alt={c.name} />
            </div>
            <div className="client-card-body">
              <span className="client-badge">{c.badge}</span>
              <h3>{c.name}</h3>
              <p>{c.summary}</p>
              <div className="client-pills">
                {c.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          </TiltCard3D>
        ))}
      </div>
    </section>
  </div>
);

export const ContactSubpage: React.FC<{
  preselectedServices: string[];
  preselectedZone: string;
  onNavigate: (route: RouteId, wpIdx?: number) => void;
}> = ({ preselectedServices, preselectedZone, onNavigate }) => (
  <div className="subpage-shell">
    <section className="glass-page-hero">
      <div className="container">
        <div className="breadcrumb">
          <button type="button" onClick={() => onNavigate('home', 0)}>Home</button>
          <span>/</span>
          <span>Contact Control Room</span>
        </div>
        <span className="section-tag">CONTACT OUR ADYAR HEADQUARTERS</span>
        <h1 className="page-hero-title">Request Your Free <span className="text-blue">Site Assessment</span></h1>
        <p className="page-hero-sub">Connect directly with Proprietor Gangatharan .R and our Adyar L.B. Road dispatch desk for rapid security or staffing deployment across Chennai.</p>
      </div>
    </section>

    <section className="section-surface section-ice-surface">
      <div className="container">
        <ContactControlSection
          preselectedServices={preselectedServices}
          preselectedZone={preselectedZone}
        />
      </div>
    </section>
  </div>
);
