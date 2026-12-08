import published from './homepage-proof.json';
import newYork from './nyvs26-vc-firms.json';

/** Corporate homepage evidence; not a roster for a particular event. */
export const pastKeynoteSpeakers = published.keynotes;
export const keynotePortraitCredits = published.keynotePortraitCredits;

export interface VcLogoFirm {
  id: string;
  name: string;
  logo: { src: string; width: number; height: number; monochrome?: boolean; whiteDetail?: boolean; detailVariant?: 'antler' | 'woven-capital' };
  showName?: boolean;
}

const availableVcFirms: VcLogoFirm[] = [...published.vcFirms, ...newYork.vcFirms].map(firm => ({
  ...firm,
  logo: {
    ...firm.logo,
    monochrome: true,
    whiteDetail: ['draper-dragon', 'two-bear-capital'].includes(firm.id),
    detailVariant: firm.id === 'antler' ? 'antler' : firm.id === 'woven-capital' ? 'woven-capital' : undefined,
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
