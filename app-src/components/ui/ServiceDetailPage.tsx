import React from 'react';
import { BUSINESS_INFO, SERVICES_DATA } from '../../data/siteData';
import type { RouteId, ServiceItem } from '../../state/worldTypes';
import { TiltCard3D } from './TiltCard3D';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (route: RouteId, wpIdx?: number, preServices?: string[]) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service, onNavigate }) => {
  const siblings = SERVICES_DATA.filter((s) => s.id !== service.id);

  return (
    <div className="subpage-shell">
      <section className="glass-page-hero">
        <div className="container">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home', 0)}>Home</button>
            <span>/</span>
            <button type="button" onClick={() => onNavigate('services', 3)}>Services</button>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <span className="section-tag">DIVISION {service.num} &bull; {service.kicker}</span>
          <h1 className="page-hero-title">{service.title}</h1>
          <p className="page-hero-sub">{service.detailDesc}</p>
        </div>
      </section>

      <div className="service-subnav-bar">
        <div className="container service-pill-nav">
          <button type="button" className="service-pill-link" onClick={() => onNavigate('services', 3)}>All 4 Divisions</button>
          {SERVICES_DATA.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`service-pill-link ${s.id === service.id ? 'active' : ''}`}
              onClick={() => onNavigate(s.route)}
            >
              {s.num}. {s.shortTitle}
            </button>
          ))}
        </div>
      </div>

      <section className="section-surface">
        <div className="container service-row">
          <TiltCard3D className="service-visual-wrap">
            <div className="shape-frame shape-arch">
              <img src={service.image} alt={service.imageAlt} />
            </div>
            <span className="shape-num-badge">{service.num}</span>
          </TiltCard3D>

          <div className="service-content">
            <span className="service-kicker">{service.kicker}</span>
            <h3>{service.title}</h3>
            <p>{service.detailDesc}</p>

            <div className="service-meta-row">
              {service.meta.map((m) => (
                <div key={m.label} className="service-meta-box">
                  <span>{m.label}</span>
                  <strong>{m.value}</strong>
                </div>
              ))}
            </div>

            <ul className="check-list">
              {service.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>

            <div className="service-cta-group">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onNavigate('contact', 6, service.checkboxValues)}
              >
                Request {service.shortTitle} Quote →
              </button>
              <a
                href={`${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(`Hello Ganga Security Services, I would like a quote for ${service.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg"
              >
                Direct WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-surface section-ice-surface">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag">DUTY SCOPE &amp; STANDARDS</span>
            <h2 className="section-title">Operational Scope &amp; <span className="text-blue">Site Protocol</span></h2>
          </div>

          <div className="scope-grid-4">
            {service.scope.map((sc) => (
              <TiltCard3D key={sc.num} className="scope-card">
                <span className="scope-num">{sc.num}</span>
                <h3>{sc.title}</h3>
                <p>{sc.desc}</p>
              </TiltCard3D>
            ))}
          </div>

          <div className="sectors-band">
            {service.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <section className="section-surface">
        <div className="container">
          <div className="section-head-split">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-tag">EXPLORE OTHER DIVISIONS</span>
              <h2 className="section-title">Related <span className="text-blue">Service Portals</span></h2>
            </div>
            <button type="button" className="btn btn-outline btn-lg" onClick={() => onNavigate('services', 3)}>
              View All Services →
            </button>
          </div>

          <div className="other-services-grid">
            {siblings.map((sib) => (
              <TiltCard3D key={sib.id} className="preview-card" onClick={() => onNavigate(sib.route)}>
                <div className="mini-shape-thumb shape-leaf">
                  <img src={sib.image} alt={sib.imageAlt} />
                </div>
                <span className="client-badge">{sib.num} &bull; {sib.kicker}</span>
                <h3>{sib.title}</h3>
                <p>{sib.summary}</p>
                <span className="card-arrow-link">Open Service Portal →</span>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
