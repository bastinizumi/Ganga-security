import React from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { BUSINESS_INFO, SERVICES_DATA } from '../../data/siteData';
import type { RouteId } from '../../state/worldTypes';

interface SiteFooterProps {
  onNavigate: (route: RouteId, wpIdx?: number) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand-col">
          <div className="footer-logo-badge">
            <BrandLogo className="footer-logo-svg" />
          </div>
          <p>
            {BUSINESS_INFO.tagline} &mdash; delivering trained Men &amp; Women Security Guards, Housekeeping Staff,
            Executive Bouncers, and Corporate &amp; Builder Staffing across Chennai.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <button type="button" onClick={() => onNavigate('home', 0)}>Home</button>
          <button type="button" onClick={() => onNavigate('about')}>About Us</button>
          <button type="button" onClick={() => onNavigate('services', 3)}>All Services</button>
          <button type="button" onClick={() => onNavigate('clients', 4)}>Trusted Clients</button>
          <button type="button" onClick={() => onNavigate('contact', 6)}>Request Quote</button>
        </div>

        <div className="footer-col">
          <h4>Our 4 Divisions</h4>
          {SERVICES_DATA.map((s) => (
            <button key={s.id} type="button" onClick={() => onNavigate(s.route)}>{s.title}</button>
          ))}
        </div>

        <div className="footer-col">
          <h4>Adyar Head Office</h4>
          <p>{BUSINESS_INFO.addressLine}</p>
          <a href={BUSINESS_INFO.telPrimary}>{BUSINESS_INFO.phonePrimary}</a>
          <a href={BUSINESS_INFO.telSecondary}>{BUSINESS_INFO.phoneSecondary}</a>
          <a href={`mailto:${BUSINESS_INFO.emailSecondary}`}>{BUSINESS_INFO.emailSecondary}</a>
          <a href={`mailto:${BUSINESS_INFO.emailPrimary}`}>{BUSINESS_INFO.emailPrimary}</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 {BUSINESS_INFO.brand}. All Rights Reserved.</span>
        <span className="webmission-credit">
          Developed by <strong>WebMission 2026</strong>
        </span>
      </div>
    </div>
  </footer>
);
