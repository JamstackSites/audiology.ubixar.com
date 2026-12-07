export const frequencies = [250, 500, 1000, 2000, 4000, 8000];
export const levels = Array.from({ length: 13 }, (_, index) => index * 10);

export const sounds = [
  { id: 'leaves', label: 'Leaves rustling', x: 287, y: 30, description: 'Rustling leaves are soft and often sit near the top of the chart.' },
  { id: 'bird', label: 'Birdsong', x: 402, y: 67, description: 'Many bird calls sit toward the higher-pitched end of the chart.' },
  { id: 'kettle', label: 'Kettle', x: 402, y: 207, description: 'A kettle whistle is usually high-pitched and easier to notice when it’s close.' },
  { id: 'speech', label: 'Conversation', x: 181, y: 118, description: 'Conversation spans many pitches, from lower vowel sounds to softer consonants.' },
  { id: 'mower', label: 'Lawn mower', x: 71, y: 251, description: 'A mower is plotted lower down because it’s loud, even at a distance.' },
  { id: 'voiced', label: 'm and oo', x: 118, y: 82, description: 'The low-pitched parts of speech often help you hear that someone is talking.' },
  { id: 'consonants', label: 's, th and f', x: 343, y: 101, description: 'Softer consonants help tell similar words apart.' },
] as const;

const hearingLevelUnit = 'dB HL';
export const chartLabels = {
  caption: 'Example audiogram',
  pitch: 'Pitch in Hz',
  units: hearingLevelUnit,
  prompt: 'Select a sound to see where it sits.',
  legend: [
    { marker: 'O', text: 'Right ear', colour: 'text-right-ear' },
    { marker: 'X', text: 'Left ear', colour: 'text-left-ear' },
    { marker: 'Hz', text: 'Pitch across' },
    { marker: hearingLevelUnit, text: 'Hearing level down' },
    { marker: 'Speech banana', text: 'The shaded area where many speech sounds fall.', wide: true },
  ],
};
