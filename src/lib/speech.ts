// Text-to-speech through the browser's built-in Web Speech API.
// Voices come from the device, so speech keeps working offline on most
// systems (some voices on some systems are network voices and need a connection).

export interface SpeechOptions {
  voiceURI: string | null
  rate: number
  pitch: number
}

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

export function getVoices(): SpeechSynthesisVoice[] {
  if (!speechSupported()) return []
  return window.speechSynthesis.getVoices()
}

/** Calls `callback` now and whenever the list of voices changes. Returns a function that stops listening. */
export function watchVoices(callback: (voices: SpeechSynthesisVoice[]) => void): () => void {
  if (!speechSupported()) {
    callback([])
    return () => {}
  }
  const synth = window.speechSynthesis
  const update = () => callback(synth.getVoices())
  update()
  synth.addEventListener('voiceschanged', update)
  return () => synth.removeEventListener('voiceschanged', update)
}

export function speak(text: string, options: SpeechOptions): void {
  if (!speechSupported() || !text.trim()) return
  const synth = window.speechSynthesis
  // Stop whatever is being said so quick taps don't pile up in a queue.
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  const voice = options.voiceURI ? synth.getVoices().find((v) => v.voiceURI === options.voiceURI) : undefined
  if (voice) {
    utterance.voice = voice
    utterance.lang = voice.lang
  } else {
    utterance.lang = document.documentElement.lang || 'en'
  }
  utterance.rate = options.rate
  utterance.pitch = options.pitch
  synth.speak(utterance)
}

export function stopSpeaking(): void {
  if (speechSupported()) window.speechSynthesis.cancel()
}
