// Recording prompts for Executive Presence Assessment

export interface RecordingPrompt {
  id: number;
  title: string;
  scenario: string;
  instruction: string;
  duration: string;
}

export const RECORDING_PROMPTS: RecordingPrompt[] = [
  {
    id: 1,
    title: 'The Decline',
    scenario: 'A friend invites you to their event this weekend, but you\'re exhausted and need to rest.',
    instruction: 'Record yourself kindly but clearly declining the invitation.',
    duration: '15-30 seconds',
  },
  {
    id: 2,
    title: 'The Introduction',
    scenario: 'You\'re at a dinner party and someone asks what you do.',
    instruction: 'Introduce yourself and your work in about 30 seconds.',
    duration: '20-40 seconds',
  },
  {
    id: 3,
    title: 'The Boundary',
    scenario: 'A colleague keeps interrupting you in meetings.',
    instruction: 'Record yourself addressing this with them directly.',
    duration: '15-30 seconds',
  },
  {
    id: 4,
    title: 'The Ask',
    scenario: 'You need to request a deadline extension from someone who\'s counting on you.',
    instruction: 'Record yourself making the ask.',
    duration: '15-30 seconds',
  },
];

export function getPrompt(promptNumber: number): RecordingPrompt | null {
  return RECORDING_PROMPTS.find(p => p.id === promptNumber) || null;
}

export function getTotalPrompts(): number {
  return RECORDING_PROMPTS.length;
}
