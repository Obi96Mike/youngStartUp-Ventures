import published from './homepage-proof.json';
import newYork from './nyvs26-vc-firms.json';
import display from './vc-logo-display.json';

/** Corporate homepage evidence; not a roster for a particular event. */
export const pastKeynoteSpeakers = published.keynotes;

export interface VcLogoFirm {
  id: string;
  name: string;
  logo: { src: string; width: number; height: number; monochrome?: boolean; whiteDetail?: boolean; detailVariant?: 'antler' | 'woven-capital'; mobileCanvasStyle?: string };
  showName?: boolean;
}

const mobileViewports: Record<string, number[]> = display.viewports;

/** Scale only the visible mobile artwork; keep the original source and desktop canvas. */
function mobileCanvasStyle(id: string, width: number, height: number): string | undefined {
  const bounds = mobileViewports[id];
  if (!bounds) return undefined;
  const [x, y, visibleWidth, visibleHeight] = bounds;
  const scale = Math.min(136 / visibleWidth, 36 / visibleHeight);
  const px = (value: number) => `${Number(value.toFixed(6))}px`;
  return [
    `--vc-mobile-image-width: ${px(width * scale)}`,
    `--vc-mobile-image-height: ${px(height * scale)}`,
    `--vc-mobile-image-x: ${px(-(x + visibleWidth / 2) * scale)}`,
    `--vc-mobile-image-y: ${px(-(y + visibleHeight / 2) * scale)}`,
  ].join('; ');
}

const availableVcFirms: VcLogoFirm[] = [...published.vcFirms, ...newYork.vcFirms].map(firm => ({
  ...firm,
  logo: {
    ...firm.logo,
    monochrome: true,
    whiteDetail: ['draper-dragon', 'two-bear-capital'].includes(firm.id),
    detailVariant: firm.id === 'antler' ? 'antler' : firm.id === 'woven-capital' ? 'woven-capital' : undefined,
    mobileCanvasStyle: mobileCanvasStyle(firm.id, firm.logo.width, firm.logo.height),
  },
}));
const firmsById = new Map(availableVcFirms.map(firm => [firm.id, firm]));

/** Editorial recognition order for founders; not a ranking of investment quality. */
const vcLogoRowIds = [
  [
    'index-ventures', 'lightspeed', 'general-catalyst', 'nea',
    'khosla-ventures', 'greylock', 'bain-capital-ventures', 'norwest',
    'notable-capital', 'crv', 'venrock', 'nexus-venture-partners',
  ],
  [
    'intel-capital', 'qualcomm-ventures', 'novo-holdings', 'bosch-ventures',
    'woven-capital', 'antler', 'plug-and-play', 'alumni-ventures',
    'draper-associates', 'dcm', 'dcvc', 'emergence-capital',
  ],
  [
    'felicis', 'qed-investors', 'arch-venture-partners', 'pear-vc',
    'jump-capital', 'revolution', 'mercury-fund', 'inspired-capital',
    'bold-capital', 'draper-dragon', 'two-bear-capital', 'mac-venture-capital',
  ],
] as const;

export const vcLogoRows = vcLogoRowIds.map(ids => ids.map(id => {
  const firm = firmsById.get(id);
  if (!firm) throw new Error(`Missing homepage VC logo: ${id}`);
  return firm;
}));
export const vcLogoFirms = vcLogoRows.flat();
