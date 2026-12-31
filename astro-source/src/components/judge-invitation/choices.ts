// Keep the source form's stored values when they differ from the visible labels.
export type Choice = string | [label: string, value: string];

export const tracks: Choice[] = [
  'AI',
  ['Climate Tech / Cleantech', 'Clean Tech'],
  ['Digital Health / HealthTech', 'Digital Health'],
  ['Fintech', 'Fin Tech'],
  ['Life Sciences / BioTech', 'LifeSciences/Healthcare'],
  ['MedTech', 'Medtech'],
  'Seed',
  'Tech',
];

export const reception: Choice[] = [
  ['Yes', 'Accepted'],
  ['No', 'Declined'],
  ['Maybe', 'Not sure yet'],
];

export const industries: Choice[] = [
  ['Agritech / FoodTech', 'AgriTech/FoodTech'],
  ['AI / Machine Learning', 'AI'],
  ['BioTech / Pharma', 'BioTech/Pharma'],
  'Blockchain / Web3',
  'CleanTech',
  'Climate Tech',
  'Consumer Products',
  'Consumer Tech',
  'Cyber Security',
  ['Digital Health / HealthTech', 'Healthcare IT'],
  'eCommerce',
  'EdTech',
  'Enterprise Tech',
  ['FinTech / Insurtech', 'FinTech'],
  'Gaming',
  ['Hardware / Deep Tech', 'Hardware'],
  'IoT',
  ['Life Sciences / Healthcare', 'LifeSciences/Healthcare'],
  'Marketing Tech',
  'MedTech',
  ['Mobile / Communication', 'Mobile/Communication'],
  'Proptech',
  'Robotics',
  ['Software / SaaS', 'SaaS'],
  'VR / Metaverse',
];

export const stages: Choice[] = [
  'Seed Stage',
  'Early Stage',
  'Mid Stage',
  'Later Stage',
];

export const regions: Choice[] = [
  ['USA', 'United States'],
  'Canada',
  'UK',
  'Israel',
  'Europe',
  'Africa',
  'China',
  'Japan',
  'India',
  'Southeast Asia',
  'Mexico',
  'Central America',
  'South America',
  ['None of the Above', 'Specific Region Only'],
];
