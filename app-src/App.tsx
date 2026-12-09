import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { WorldCanvas } from './components/3d/WorldCanvas';
import { WorldPreloader } from './components/3d/WorldPreloader';
import { WorldNavigation } from './components/ui/WorldNavigation';
import { HomeWorldStory } from './components/ui/HomeWorldStory';
import {
  AboutSubpage,
  ClientsSubpage,
  ContactSubpage,
  ServicesOverviewSubpage
} from './components/ui/SubpageViews';
import { ServiceDetailPage } from './components/ui/ServiceDetailPage';
import { SiteFooter } from './components/ui/SiteFooter';
import { SCENE_WAYPOINTS, SERVICES_DATA, ZONES_DATA } from './data/siteData';
import type { CameraMode, ClientItem, RouteId } from './state/worldTypes';

gsap.registerPlugin(ScrollTrigger);

function getInitialRoute(): RouteId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const fileName = window.location.pathname.split('/').pop()?.toLowerCase() || '';
  const raw = hash || fileName;
  if (!raw || raw === 'index.html' || raw === 'home') return 'home';
  if (raw.includes('security-guards')) return 'security-guards';
  if (raw.includes('housekeeping')) return 'housekeeping-services';
  if (raw.includes('bouncers')) return 'bouncers-event-security';
  if (raw.includes('corporate')) return 'corporate-builder-staffing';
  if (raw.includes('services')) return 'services';
  if (raw.includes('about')) return 'about';
  if (raw.includes('clients')) return 'clients';
  if (raw.includes('contact')) return 'contact';
  return 'home';
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteId>(() => getInitialRoute());
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cameraMode, setCameraMode] = useState<CameraMode>('INTRO');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeZoneId, setActiveZoneId] = useState('adyar');
  const [selectedClient, setSelectedClient] = useState<ClientItem | null>(null);
  const [preServices, setPreServices] = useState<string[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync Hash routing cleanly without reloading the persistent WebGL world
  useEffect(() => {
    const onHash = () => setRoute(getInitialRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Controlled Camera Handoff on Preloader completion: INTRO -> AUTO_PRESENTATION (or REDUCED_MOTION)
  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    setCameraMode((prev) => {
      if (reducedMotion) return 'REDUCED_MOTION';
      return prev === 'INTRO' ? 'AUTO_PRESENTATION' : prev;
    });
  }, [reducedMotion]);

  // Lenis + GSAP ScrollTrigger camera synchronization on Home world journey
  useEffect(() => {
    if (reducedMotion) {
      setCameraMode('REDUCED_MOTION');
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      if (window.scrollY > 12) {
        setCameraMode((curr) => (curr === 'AUTO_PRESENTATION' ? 'SCROLL_INTERACTIVE' : curr));
      }
    });

    const tickerFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const onWheelOrTouch = () => {
      setCameraMode((curr) => (curr === 'AUTO_PRESENTATION' ? 'SCROLL_INTERACTIVE' : curr));
    };
    window.addEventListener('wheel', onWheelOrTouch, { passive: true });
    window.addEventListener('touchmove', onWheelOrTouch, { passive: true });

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      }
    });

    return () => {
      st.kill();
      window.removeEventListener('wheel', onWheelOrTouch);
      window.removeEventListener('touchmove', onWheelOrTouch);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, route]);

  const navigate = useCallback(
    (targetRoute: RouteId, waypointIdx?: number, nextPreServices?: string[]) => {
      if (nextPreServices && nextPreServices.length > 0) setPreServices(nextPreServices);

      // Update camera smoothly when entering subpages so background architecture shifts subtly
      if (targetRoute !== 'home') {
        const subpageDepth: Record<RouteId, number> = {
          home: 0,
          services: 0.52,
          'security-guards': 0.16,
          'housekeeping-services': 0.52,
          'bouncers-event-security': 0.52,
          'corporate-builder-staffing': 0.52,
          about: 0.34,
          clients: 0.68,
          contact: 1.0
        };
        setScrollProgress(subpageDepth[targetRoute] ?? 0.34);
        setCameraMode(reducedMotion ? 'REDUCED_MOTION' : 'SCROLL_INTERACTIVE');
        window.location.hash = targetRoute;
        setRoute(targetRoute);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      window.location.hash = 'home';
      setRoute('home');
      setCameraMode(reducedMotion ? 'REDUCED_MOTION' : 'SCROLL_INTERACTIVE');

      if (typeof waypointIdx === 'number' && SCENE_WAYPOINTS[waypointIdx]) {
        const wpId = SCENE_WAYPOINTS[waypointIdx].id;
        requestAnimationFrame(() => {
          const targetEl = document.getElementById(wpId);
          if (targetEl && lenisRef.current) {
            lenisRef.current.scrollTo(targetEl, { offset: -72, duration: 1.2 });
          } else if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [reducedMotion]
  );

  const activeZoneMapPos = useMemo<[number, number] | null>(() => {
    const z = ZONES_DATA.find((item) => item.id === activeZoneId);
    return z ? z.mapPos : null;
  }, [activeZoneId]);

  const activeService = SERVICES_DATA.find((s) => s.route === route);
  const currentZoneObj = ZONES_DATA.find((z) => z.id === activeZoneId);

  return (
    <div className="app-world-root">
      {!preloaderDone && (
        <WorldPreloader onComplete={handlePreloaderComplete} reducedMotion={reducedMotion} />
      )}

      {/* Persistent WebGL 3D Headquarters World (Never Unmounts Across Pages) */}
      <WorldCanvas
        route={route}
        cameraMode={cameraMode}
        scrollProgress={scrollProgress}
        activeZoneId={activeZoneId}
        activeZoneMapPos={activeZoneMapPos}
        onSelectZone={setActiveZoneId}
        onOpenRoute={(r) => navigate(r)}
        onSelectClient={setSelectedClient}
        reducedMotion={reducedMotion}
      />

      <WorldNavigation
        route={route}
        scrollProgress={scrollProgress}
        cameraMode={cameraMode}
        onNavigate={navigate}
        onToggleCameraMode={() =>
          setCameraMode((m) => (m === 'AUTO_PRESENTATION' ? 'SCROLL_INTERACTIVE' : 'AUTO_PRESENTATION'))
        }
      />

      <main className="world-foreground-layer">
        {route === 'home' && (
          <HomeWorldStory
            activeZoneId={activeZoneId}
            onSelectZone={setActiveZoneId}
            onNavigate={navigate}
            onSelectClient={setSelectedClient}
          />
        )}

        {route === 'services' && <ServicesOverviewSubpage onNavigate={navigate} />}
        {activeService && <ServiceDetailPage service={activeService} onNavigate={navigate} />}
        {route === 'about' && <AboutSubpage onNavigate={navigate} />}
        {route === 'clients' && (
          <ClientsSubpage onNavigate={navigate} onSelectClient={setSelectedClient} />
        )}
        {route === 'contact' && (
          <ContactSubpage
            preselectedServices={preServices}
            preselectedZone={currentZoneObj?.name || 'Adyar HQ'}
            onNavigate={navigate}
          />
        )}
      </main>

      <SiteFooter onNavigate={navigate} />

      {/* Client Landmark Detail Modal */}
      {selectedClient && (
        <div
          className="modal-backdrop open"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedClient(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedClient(null)}
              aria-label="Close landmark details"
            >
              <X size={20} />
            </button>
            <div className="modal-client-grid">
              <div className={`modal-client-img ${selectedClient.isLogo ? 'is-logo-box' : ''}`}>
                <img src={selectedClient.image} alt={selectedClient.name} />
              </div>
              <div>
                <span className="client-badge">{selectedClient.badge}</span>
                <h3>{selectedClient.name}</h3>
                <p>{selectedClient.summary}</p>
                <div className="client-pills" style={{ marginBottom: 20 }}>
                  {selectedClient.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => {
                    const wanted = selectedClient.tags.slice(0, 1);
                    setSelectedClient(null);
                    navigate('contact', 6, wanted);
                  }}
                >
                  Request Similar Deployment →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
