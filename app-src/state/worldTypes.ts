export type RouteId =
  | 'home'
  | 'services'
  | 'security-guards'
  | 'housekeeping-services'
  | 'bouncers-event-security'
  | 'corporate-builder-staffing'
  | 'about'
  | 'clients'
  | 'contact';

export type CameraMode =
  | 'INTRO'
  | 'AUTO_PRESENTATION'
  | 'SCROLL_INTERACTIVE'
  | 'PAUSED'
  | 'REDUCED_MOTION';

export interface WaypointSpec {
  id: string;
  label: string;
  scrollAt: number;
  position: [number, number, number];
  lookAt: [number, number, number];
}

export interface ServiceItem {
  id: 'security-guards' | 'housekeeping' | 'bouncers' | 'staffing';
  route: RouteId;
  num: string;
  title: string;
  shortTitle: string;
  kicker: string;
  summary: string;
  detailDesc: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  meta: { label: string; value: string }[];
  scope: { num: string; title: string; desc: string }[];
  tags: string[];
  checkboxValues: string[];
  portalPos: [number, number, number];
}

export interface ClientItem {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  category: string;
  summary: string;
  image: string;
  isLogo?: boolean;
  tags: string[];
  archetype: 'temple' | 'residential' | 'commercial' | 'tech' | 'banquet' | 'hospital';
  pos3d: [number, number, number];
}

export interface ZoneItem {
  id: string;
  name: string;
  tag: string;
  title: string;
  desc: string;
  isHQ?: boolean;
  mapPos: [number, number];
}
