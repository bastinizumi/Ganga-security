import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { BUSINESS_INFO, SERVICES_DATA } from '../../data/siteData';
import type { CameraMode, RouteId } from '../../state/worldTypes';

interface WorldNavigationProps {
  route: RouteId;
  scrollProgress: number;
  cameraMode: CameraMode;
  onNavigate: (route: RouteId, waypointIdx?: number) => void;
  onToggleCameraMode: () => void;
}

export const WorldNavigation: React.FC<WorldNavigationProps> = ({
  route,
  scrollProgress,
  cameraMode,
  onNavigate,
  onToggleCameraMode
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [servicesOpen]);

  const go = (target: RouteId, wpIdx?: number) => {
    setDrawerOpen(false);
    setServicesOpen(false);
    onNavigate(target, wpIdx);
  };

  const isServiceRoute =
    route === 'services' ||
    route === 'security-guards' ||
    route === 'housekeeping-services' ||
    route === 'bouncers-event-security' ||
    route === 'corporate-builder-staffing';

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span>{BUSINESS_INFO.tagline} &bull; 24/7 Trained Manpower &amp; Security Deployment</span>
          <div className="top-bar-links">
            <a href={BUSINESS_INFO.telPrimary}>{BUSINESS_INFO.phonePrimary}</a>
            <span className="divider">|</span>
            <a href={BUSINESS_INFO.telSecondary}>{BUSINESS_INFO.phoneSecondary}</a>
          </div>
        </div>
      </div>

      <header className="glass-navbar" id="navbar">
        <div className="container nav-container">
          <button type="button" className="brand-logo" onClick={() => go('home', 0)} aria-label="Ganga Security Services Home">
            <BrandLogo className="brand-svg" />
          </button>

          <nav className="nav-links" aria-label="Primary Navigation">
            <button
              type="button"
              className={`nav-link ${route === 'home' ? 'active' : ''}`}
              onClick={() => go('home', 0)}
            >
              HOME
            </button>

            <button
              type="button"
              className={`nav-link ${route === 'about' ? 'active' : ''}`}
              onClick={() => go('about')}
            >
              ABOUT
            </button>

            <div ref={servicesDropdownRef} className={`nav-item-dropdown ${servicesOpen ? 'open' : ''}`}>
              <button
                type="button"
                className={`nav-link nav-link-parent ${isServiceRoute ? 'active' : ''}`}
                onClick={() => setServicesOpen((o) => !o)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
              >
                <span>SERVICES</span>
                <ChevronDown size={14} strokeWidth={2.5} className="nav-caret" />
              </button>
              <div className="nav-dropdown-menu" role="menu">
                <button type="button" className="nav-dropdown-link" onClick={() => go('services', 3)}>
                  <span>All 4 Service Divisions</span>
                </button>
                <div className="nav-dropdown-divider" />
                {SERVICES_DATA.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    className={`nav-dropdown-link ${route === srv.route ? 'active' : ''}`}
                    onClick={() => go(srv.route)}
                  >
                    <span className="dd-num">{srv.num}</span>
                    <span>{srv.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className={`nav-link ${route === 'clients' ? 'active' : ''}`}
              onClick={() => go('clients', 4)}
            >
              CLIENTS
            </button>

            <button
              type="button"
              className={`nav-link ${route === 'contact' ? 'active' : ''}`}
              onClick={() => go('contact', 6)}
            >
              CONTACT
            </button>
          </nav>

          <div className="nav-actions">
            {route === 'home' && cameraMode !== 'REDUCED_MOTION' && (
              <button
                type="button"
                className={`tour-pill-btn ${cameraMode === 'AUTO_PRESENTATION' ? 'is-auto-active' : ''}`}
                onClick={onToggleCameraMode}
                aria-pressed={cameraMode === 'AUTO_PRESENTATION'}
                title="Toggle Scroll-Only vs Auto Tour Mode"
              >
                <span className={`dot-live ${cameraMode === 'AUTO_PRESENTATION' ? 'is-auto' : ''}`} />
                <span>{cameraMode === 'AUTO_PRESENTATION' ? 'Auto Tour: ON' : 'Scroll-Controlled'}</span>
              </button>
            )}
            <button type="button" className="btn btn-primary btn-sm" onClick={() => go('contact', 6)}>
              Get Free Quote
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${Math.max(0.02, scrollProgress)})` }}
          aria-hidden="true"
        />
      </header>

      {/* Mobile Slide Drawer */}
      <div className={`mobile-drawer ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="mobile-drawer-head">
          <BrandLogo className="brand-svg" />
          <button
            type="button"
            className="mobile-close-btn"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mobile-drawer-body">
          <button type="button" className="mobile-nav-link" onClick={() => go('home', 0)}>Home</button>
          <button type="button" className="mobile-nav-link" onClick={() => go('about')}>About Standards</button>
          <button
            type="button"
            className={`mobile-nav-link mobile-nav-toggle ${mobileServicesOpen ? 'open' : ''}`}
            onClick={() => setMobileServicesOpen((o) => !o)}
            aria-expanded={mobileServicesOpen}
          >
            <span>Services</span>
            <ChevronDown size={18} strokeWidth={2.5} className="mobile-caret" />
          </button>
          {mobileServicesOpen && (
            <div className="mobile-sublinks">
              <button type="button" className="mobile-sublinks-all" onClick={() => go('services', 3)}>
                All 4 Service Divisions
              </button>
              {SERVICES_DATA.map((srv) => (
                <button key={srv.id} type="button" onClick={() => go(srv.route)}>
                  {srv.num}. {srv.title}
                </button>
              ))}
            </div>
          )}
          <button type="button" className="mobile-nav-link" onClick={() => go('clients', 4)}>Trusted Clients</button>
          <button type="button" className="mobile-nav-link" onClick={() => go('contact', 6)}>Contact Control Room</button>
        </div>

        <div className="mobile-drawer-foot">
          <button type="button" className="btn btn-primary btn-block" onClick={() => go('contact', 6)}>
            Get Free Quote →
          </button>
          <div className="mobile-quick-call">
            <a href={BUSINESS_INFO.telPrimary}>Call {BUSINESS_INFO.phonePrimary}</a>
            <a href={BUSINESS_INFO.whatsappBase} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Persistent Bottom-Right Floating WhatsApp & Call Quick Dock */}
      <div className="floating-dock" aria-label="Quick Contact Shortcuts">
        <a
          href={`${BUSINESS_INFO.whatsappBase}?text=Hello%20Ganga%20Security%20Services%2C%20I%20would%20like%20to%20enquire%20about%20security%20%2F%20manpower%20services.`}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn dock-wa"
          aria-label="Chat on WhatsApp"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.19-1.24-6.2-3.51-8.42zm-8.46 18.36h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.6-.23-.37a9.92 9.92 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.46 9.93-9.96 9.93zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
          </svg>
          <span className="dock-label">WhatsApp</span>
        </a>
        <a href={BUSINESS_INFO.telPrimary} className="dock-btn dock-call" aria-label="Call Ganga Security Services">
          <Phone size={19} />
        </a>
      </div>
    </>
  );
};
