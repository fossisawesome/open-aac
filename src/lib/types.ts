import type { Word } from './vocab'

export type ButtonSize = 'small' | 'medium' | 'large'

export interface Settings {
  voiceURI: string | null
  rate: number
  pitch: number
  speakOnTap: boolean
  clearAfterSpeaking: boolean
  buttonSize: ButtonSize
}

export const defaultSettings: Settings = {
  voiceURI: null,
  rate: 0.9,
  pitch: 1,
  speakOnTap: true,
  clearAfterSpeaking: false,
  buttonSize: 'medium',
}

/** Words the user added, keyed by category id. */
export type CustomWords = Record<string, Word[]>

/** The `beforeinstallprompt` event, which TypeScript's DOM types don't include yet. */
export interface InstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function spoken(word: Word): string {
  return word.speech ?? word.label
}
