import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, ZONES_DATA } from '../../data/siteData';

interface ContactControlSectionProps {
  preselectedServices?: string[];
  preselectedZone?: string;
}

const SERVICE_OPTIONS = [
  'Security Guards (Men)',
  'Security Guards (Women)',
  'Housekeeping Services',
  'Bouncers / Event Security',
  'Corporate & Builder Staffing'
];

export const ContactControlSection: React.FC<ContactControlSectionProps> = ({
  preselectedServices = [],
  preselectedZone = ''
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(preselectedServices);
  const [location, setLocation] = useState(preselectedZone);
  const [details, setDetails] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; error: boolean }>({ msg: '', error: false });
  const multiSelectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (multiSelectRef.current && !multiSelectRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (preselectedServices.length > 0) setSelectedServices(preselectedServices);
  }, [preselectedServices]);

  useEffect(() => {
    if (preselectedZone) setLocation(preselectedZone);
  }, [preselectedZone]);

  const toggleService = (val: string) => {
    setSelectedServices((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const validate = () => {
    if (!name.trim()) return 'Please enter your name.';
    if (!phone.trim() || phone.trim().length < 8) return 'Please enter a valid phone / WhatsApp number.';
    if (selectedServices.length === 0) return 'Please select at least one service required.';
    if (!location.trim()) return 'Please enter the site location / area in Chennai.';
    return null;
  };

  const buildMessage = () =>
    'Hello Ganga Security Services,\n' +
    'I would like to request a Security / Manpower Assessment:\n\n' +
    `*Name:* ${name.trim()}\n` +
    `*Phone:* ${phone.trim()}\n` +
    `*Email:* ${email.trim() || 'Not provided'}\n` +
    `*Services Needed:* ${selectedServices.join(', ')}\n` +
    `*Site Location:* ${location.trim()}\n` +
    `*Details:* ${details.trim() || 'Requesting free site assessment & quote.'}`;

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setFeedback({ msg: err, error: true });
      return;
    }
    setFeedback({ msg: 'Ready! Opening WhatsApp (+91 80724 58314).', error: false });
    const url = `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    const err = validate();
    if (err) {
      setFeedback({ msg: err, error: true });
      return;
    }
    setFeedback({ msg: 'Opening your email client addressed to Ganga Security Services.', error: false });
    const subject = encodeURIComponent(`Site Assessment Request — ${selectedServices.join(', ')} (${location.trim()})`);
    const body = encodeURIComponent(buildMessage().replace(/\*/g, ''));
    window.location.href = `mailto:${BUSINESS_INFO.emailSecondary},${BUSINESS_INFO.emailPrimary}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-layout">
      <div className="contact-info-side">
        <div className="contact-cards">
          <div className="info-tile">
            <div className="info-icon"><MapPin size={20} color="#0058A3" /></div>
            <div>
              <span className="info-label">OFFICE ADDRESS</span>
              <p>
                <strong>{BUSINESS_INFO.brand}</strong><br />
                No: 96/60, First Floor, L.B. Road, Adyar,<br />Chennai - 600 020.
              </p>
              <a href={BUSINESS_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="info-link">
                View on Google Maps →
              </a>
            </div>
          </div>

          <div className="info-tile">
            <div className="info-icon"><Phone size={20} color="#0058A3" /></div>
            <div>
              <span className="info-label">DIRECT PHONE (PROPRIETOR: {BUSINESS_INFO.proprietor.toUpperCase()})</span>
              <a href={BUSINESS_INFO.telPrimary} className="info-link-block">{BUSINESS_INFO.phonePrimary}</a>
              <a href={BUSINESS_INFO.telSecondary} className="info-link-block">{BUSINESS_INFO.phoneSecondary}</a>
            </div>
          </div>

          <div className="info-tile">
            <div className="info-icon"><Mail size={20} color="#0058A3" /></div>
            <div>
              <span className="info-label">OFFICIAL EMAIL</span>
              <a href={`mailto:${BUSINESS_INFO.emailPrimary}`} className="info-link-block">{BUSINESS_INFO.emailPrimary}</a>
              <a href={`mailto:${BUSINESS_INFO.emailSecondary}`} className="info-link-block">{BUSINESS_INFO.emailSecondary}</a>
            </div>
          </div>
        </div>

        <div className="coverage-chips">
          <span className="cov-label">Service Coverage Zones:</span>
          {ZONES_DATA.map((z) => (
            <button
              key={z.id}
              type="button"
              className="zone-chip-btn"
              onClick={() => setLocation(z.name)}
            >
              {z.name.replace(' HQ', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="quote-form-card">
        <h3>GET A FREE QUOTE</h3>
        <p className="form-sub">Fill in your requirements for an instant WhatsApp dispatch or Email quote.</p>

        <form onSubmit={handleSubmitWhatsApp} noValidate>
          <div className="form-row-2">
            <div className="field">
              <label htmlFor="q-name">Name *</label>
              <input
                id="q-name"
                type="text"
                placeholder="e.g. Karthik Subramanian"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="q-email">Email Address</label>
              <input
                id="q-email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="q-phone">Phone / WhatsApp *</label>
              <input
                id="q-phone"
                type="tel"
                placeholder="+91 98XXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="q-loc">Site Location (Chennai) *</label>
              <input
                id="q-loc"
                type="text"
                placeholder="e.g. Adyar / OMR / Thiruvanmiyur"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field">
            <label>Multiple Service Selection *</label>
            <div ref={multiSelectRef} className={`multi-select ${dropdownOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="multi-select-trigger"
                onClick={() => setDropdownOpen((o) => !o)}
                aria-expanded={dropdownOpen}
              >
                <span className="ms-trigger-text" style={{ color: selectedServices.length ? '#191D24' : undefined }}>
                  {selectedServices.length ? selectedServices.join(', ') : 'Select one or more services'}
                </span>
                <ChevronDown size={16} className="ms-caret" />
              </button>
              <div className="multi-select-dropdown">
                {SERVICE_OPTIONS.map((opt) => (
                  <label key={opt} className="ms-option">
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(opt)}
                      onChange={() => toggleService(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="field">
            <label htmlFor="q-details">Requirements &amp; Shift Details</label>
            <textarea
              id="q-details"
              rows={3}
              placeholder="Tell us about your apartment, temple, hospital, builder site, shift hours, or guard count..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          {feedback.msg && (
            <div className={`form-feedback ${feedback.error ? 'error' : ''}`} role={feedback.error ? 'alert' : 'status'}>
              {feedback.msg}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-block">
              Send Inquiry via WhatsApp (+91 80724 58314) →
            </button>
            <button type="button" className="btn btn-outline btn-block" onClick={handleEmailFallback}>
              Send via Official Email Fallback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
