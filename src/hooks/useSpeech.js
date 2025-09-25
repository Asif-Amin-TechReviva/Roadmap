export function speak(text, opts = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const utter = new SpeechSynthesisUtterance(text)
  if (opts.lang) utter.lang = opts.lang
  if (opts.pitch != null) utter.pitch = opts.pitch
  if (opts.rate != null) utter.rate = opts.rate
  if (opts.volume != null) utter.volume = opts.volume
  if (opts.voice) {
    const voice = speechSynthesis
      .getVoices()
      .find((v) => v.name === opts.voice || v.lang === opts.voice)
    if (voice) utter.voice = voice
  }
  speechSynthesis.cancel()
  speechSynthesis.speak(utter)
}

