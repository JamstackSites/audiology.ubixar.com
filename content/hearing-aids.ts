export const lossScale = ['mild', 'moderate', 'moderately-severe', 'severe', 'profound'] as const;
type Loss = typeof lossScale[number];
/** How each step of the loss scale reads on the Hearing aids page. */
export const lossLabels: Record<Loss, string> = { mild: 'mild', moderate: 'moderate', 'moderately-severe': 'moderately severe', severe: 'severe', profound: 'profound' };
export const aidIllustrations = ['invisible-in-canal', 'completely-in-canal', 'in-the-canal', 'receiver-in-canal', 'behind-the-ear'];

export interface AidStyle {
  id: string;
  name: string;
  abbreviation: string;
  discretion: number;
  suitsLoss: { from: Loss; to: Loss };
  rechargeable: 'yes' | 'optional' | 'no';
  phoneStreaming: boolean;
  soundGenerator: boolean;
  summary: string;
}
export const styles: AidStyle[] = [
  { id: 'invisible-in-canal', name: 'Invisible-in-canal', abbreviation: 'IIC', discretion: 5, suitsLoss: { from: 'mild', to: 'moderate' }, rechargeable: 'no', phoneStreaming: false, soundGenerator: false, summary: 'A tiny custom shell sits deep in the canal, with a fine thread for removal.' },
  { id: 'completely-in-canal', name: 'Completely-in-canal', abbreviation: 'CIC', discretion: 4, suitsLoss: { from: 'mild', to: 'moderate' }, rechargeable: 'no', phoneStreaming: true, soundGenerator: false, summary: 'The custom shell sits inside the canal with a little more room for controls.' },
  { id: 'in-the-canal', name: 'In-the-canal', abbreviation: 'ITC', discretion: 3, suitsLoss: { from: 'mild', to: 'moderately-severe' }, rechargeable: 'optional', phoneStreaming: true, soundGenerator: true, summary: 'A larger custom shell leaves space for controls that are easier to handle.' },
  { id: 'receiver-in-canal', name: 'Receiver-in-canal', abbreviation: 'RIC', discretion: 4, suitsLoss: { from: 'mild', to: 'severe' }, rechargeable: 'yes', phoneStreaming: true, soundGenerator: true, summary: 'A fine wire connects a slim unit behind the ear to a speaker in the canal.' },
  { id: 'behind-the-ear', name: 'Behind-the-ear', abbreviation: 'BTE', discretion: 2, suitsLoss: { from: 'moderate', to: 'profound' }, rechargeable: 'yes', phoneStreaming: true, soundGenerator: true, summary: 'A sturdy case and ear mould make room for more power.' },
];
export const levels = [
  { id: 'essential', name: 'Essential', fromPricePerPairAud: 2900, suits: 'Quiet homes and one-to-one conversation', differences: ['Everyday speech settings', 'Basic background-noise reduction', 'Simple listening programs'] },
  { id: 'advanced', name: 'Advanced', fromPricePerPairAud: 5200, suits: 'Busy weeks, cafés and family gatherings', differences: ['More adaptable speech settings', 'Directional focus in groups', 'Automatic changes between common settings'] },
  { id: 'premium', name: 'Premium', fromPricePerPairAud: 7800, suits: 'Noisy workplaces, music and frequent streaming', differences: ['More control in complex noise', 'Dedicated music settings', 'Finer adjustments across listening environments'] },
];

export const comparisonLabels = {
  charge: 'Rechargeable',
  stream: 'Phone streaming',
  ripple: 'Sound generator',
  ear: 'Most discreet',
  reference: '10 mm reference',
  discretion: 'Discretion',
  loss: 'Suitable hearing loss',
  optional: 'Optional',
  yes: 'Yes',
  no: 'No',
};
