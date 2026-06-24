export type SiteStatus = "healthy" | "warning" | "fault" | "maintenance";
export type AssetType = "boiler" | "heatpump";
export type Severity = "critical" | "high" | "medium" | "low";

export interface Site {
  id: string;
  name: string;
  city: string;
  type: string;
  status: SiteStatus;
  bms: string | null;
  bmsConnected: boolean;
  mapX: number;
  mapY: number;
  floors: number;
  techs: number;
  schedules: number;
}

export interface Asset {
  id: string;
  siteId: string;
  name: string;
  zone: string;
  type: AssetType;
  model: string;
  status: SiteStatus;
  uptime: number;
  runtime: number;
  cop: number | null;
  energy: number;
  lastService: string;
  flowTemp: number;
  returnTemp: number;
  setpoint: number;
  bms: boolean;
  lx: number;
  ly: number;
}

export interface Alarm {
  id: string;
  assetId: string;
  siteId: string;
  title: string;
  desc: string;
  severity: Severity;
  time: string;
  code: string;
  active: boolean;
}

export const SITES: Site[] = [
  { id: "s1", name: "St. Marien Hospital", city: "Utrecht", type: "Healthcare", status: "warning", bms: "Siemens Desigo CC", bmsConnected: true, mapX: 54, mapY: 42, floors: 2, techs: 3, schedules: 5 },
  { id: "s2", name: "De Vliet Primary School", city: "Amsterdam", type: "Education", status: "healthy", bms: null, bmsConnected: false, mapX: 48, mapY: 30, floors: 1, techs: 1, schedules: 2 },
  { id: "s3", name: "Riverside Office Campus", city: "Rotterdam", type: "Commercial", status: "healthy", bms: "Tracer Ensemble", bmsConnected: true, mapX: 42, mapY: 52, floors: 3, techs: 2, schedules: 4 },
  { id: "s4", name: "Hotel Mercure Centrum", city: "The Hague", type: "Hospitality", status: "fault", bms: null, bmsConnected: false, mapX: 38, mapY: 46, floors: 2, techs: 2, schedules: 3 },
  { id: "s5", name: "Westfield Retail Centre", city: "Eindhoven", type: "Retail", status: "healthy", bms: "BACnet gateway", bmsConnected: true, mapX: 58, mapY: 58, floors: 1, techs: 1, schedules: 2 },
  { id: "s6", name: "TU Delft Engineering Block", city: "Delft", type: "Education", status: "maintenance", bms: "Siemens Desigo CC", bmsConnected: true, mapX: 40, mapY: 50, floors: 2, techs: 2, schedules: 3 },
  { id: "s7", name: "Gemeentehuis Almere", city: "Almere", type: "Municipal", status: "healthy", bms: null, bmsConnected: false, mapX: 56, mapY: 28, floors: 1, techs: 1, schedules: 1 },
  { id: "s8", name: "Sunnydale Care Home", city: "Breda", type: "Healthcare", status: "warning", bms: null, bmsConnected: false, mapX: 50, mapY: 64, floors: 1, techs: 1, schedules: 2 },
];

export const ASSETS: Asset[] = [
  { id: "a1", siteId: "s1", name: "Quinta Ace 65", zone: "Plant room A", type: "boiler", model: "Remeha Quinta Ace 65", status: "warning", uptime: 98.2, runtime: 18420, cop: null, energy: 87, lastService: "2025-11-14", flowTemp: 72, returnTemp: 58, setpoint: 70, bms: true, lx: 22, ly: 68 },
  { id: "a2", siteId: "s1", name: "Elga Ace 6kW", zone: "Ward block B", type: "heatpump", model: "Remeha Elga Ace V3", status: "healthy", uptime: 99.6, runtime: 12600, cop: 3.8, energy: 92, lastService: "2026-01-08", flowTemp: 45, returnTemp: 38, setpoint: 42, bms: true, lx: 62, ly: 35 },
  { id: "a3", siteId: "s1", name: "Quinta Ace 45", zone: "Plant room B", type: "boiler", model: "Remeha Quinta Ace 45", status: "healthy", uptime: 99.8, runtime: 22100, cop: null, energy: 94, lastService: "2025-09-22", flowTemp: 68, returnTemp: 55, setpoint: 65, bms: true, lx: 78, ly: 72 },
  { id: "a9", siteId: "s4", name: "Calenta Ace 40", zone: "Plant room", type: "boiler", model: "Remeha Calenta Ace 40", status: "fault", uptime: 91.4, runtime: 19800, cop: null, energy: 72, lastService: "2025-06-15", flowTemp: 52, returnTemp: 48, setpoint: 65, bms: false, lx: 35, ly: 60 },
  { id: "a10", siteId: "s4", name: "Elga Ace 8kW", zone: "Roof plant", type: "heatpump", model: "Remeha Elga Ace V3", status: "warning", uptime: 96.8, runtime: 11200, cop: 2.9, energy: 68, lastService: "2025-08-20", flowTemp: 38, returnTemp: 35, setpoint: 42, bms: false, lx: 68, ly: 35 },
  { id: "a6", siteId: "s3", name: "Quinta Ace 115", zone: "Basement plant", type: "boiler", model: "Remeha Quinta Ace 115", status: "healthy", uptime: 99.7, runtime: 31200, cop: null, energy: 93, lastService: "2025-10-30", flowTemp: 70, returnTemp: 56, setpoint: 68, bms: true, lx: 18, ly: 75 },
  { id: "a8", siteId: "s3", name: "Assure HT+ 12kW", zone: "East wing", type: "heatpump", model: "Baxi Assure HT+", status: "healthy", uptime: 99.2, runtime: 15400, cop: 3.6, energy: 86, lastService: "2026-03-12", flowTemp: 48, returnTemp: 40, setpoint: 45, bms: true, lx: 80, ly: 30 },
  { id: "a13", siteId: "s6", name: "Quinta Ace 65", zone: "Mechanical room", type: "boiler", model: "Remeha Quinta Ace 65", status: "maintenance", uptime: 97.5, runtime: 35600, cop: null, energy: 84, lastService: "2025-04-10", flowTemp: 66, returnTemp: 53, setpoint: 64, bms: true, lx: 28, ly: 70 },
];

export const ALARMS: Alarm[] = [
  { id: "al1", assetId: "a9", siteId: "s4", title: "Flame failure — lockout", desc: "Error E133: Flame not detected after 3 ignition attempts", severity: "critical", time: "14 min ago", code: "E133", active: true },
  { id: "al2", assetId: "a10", siteId: "s4", title: "COP below threshold", desc: "COP 2.9 below configured threshold of 3.2 for 2h", severity: "high", time: "1h ago", code: "TH-COP", active: true },
  { id: "al3", assetId: "a1", siteId: "s1", title: "Flow temperature deviation", desc: "Flow temp 72°C exceeds setpoint +5°C threshold", severity: "medium", time: "2h ago", code: "TH-FT", active: true },
  { id: "al4", assetId: "a1", siteId: "s1", title: "Defrost cycle frequency high", desc: "Defrost cycles 40% above baseline", severity: "medium", time: "4h ago", code: "HP-DEF", active: true },
  { id: "al5", assetId: "a13", siteId: "s6", title: "Annual service overdue", desc: "Last service 14 months ago", severity: "low", time: "1d ago", code: "MNT-OVD", active: true },
];

export function getSite(id: string) {
  return SITES.find((s) => s.id === id);
}

export function getAsset(id: string) {
  return ASSETS.find((a) => a.id === id);
}

export function getSiteAssets(siteId: string) {
  return ASSETS.filter((a) => a.siteId === siteId);
}

export function getActiveAlarms(siteId?: string) {
  return ALARMS.filter((a) => a.active && (!siteId || a.siteId === siteId));
}
