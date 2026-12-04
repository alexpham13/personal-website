// A short original loop. The rounded pulse and triangle voices recall handheld audio.
export function createSoundtrack(context: AudioContext) {
  const beat = .31
  const melody = [69, 0, 72, 76, 74, 72, 69, 0, 67, 0, 69, 72, 71, 67, 64, 0,
    65, 0, 69, 72, 76, 74, 72, 0, 71, 0, 74, 77, 76, 71, 67, 0]
  const bass = [45, 43, 41, 43]
  const buffer = context.createBuffer(1, Math.round(context.sampleRate * beat * melody.length), context.sampleRate)
  const samples = buffer.getChannelData(0)

  function voice(note: number, time: number, duration: number, pulse: boolean) {
    if (note === 0 || time >= duration) return 0
    const phase = (time * 440 * 2 ** ((note - 69) / 12)) % 1
    const envelope = Math.min(1, time / .025) * (1 - time / duration) ** 2
    return envelope * (pulse ? (phase < .32 ? .046 : -.022) : (1 - 4 * Math.abs(phase - .5)) * .052)
  }

  for (let i = 0; i < samples.length; i++) {
    const time = i / context.sampleRate
    const step = Math.floor(time / beat)
    samples[i] = voice(melody[step], time % beat, beat, true)
      + voice(bass[Math.floor(step / 8)], time % (beat * 4), beat * 3, false)
  }

  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = true
  source.connect(context.destination)
  source.start()
}

// A quiet rising arpeggio over the existing soundtrack.
export function playStartupCue(context: AudioContext) {
  const start = context.currentTime
  for (const [index, frequency] of [440, 659.25, 880].entries()) {
    const time = start + index * .085
    const tone = context.createOscillator()
    const gain = context.createGain()
    tone.type = 'triangle'
    tone.frequency.value = frequency
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(.035, time + .024)
    gain.gain.exponentialRampToValueAtTime(.001, time + .38)
    tone.connect(gain).connect(context.destination)
    tone.start(time)
    tone.stop(time + .39)
    tone.onended = () => {
      tone.disconnect()
      gain.disconnect()
    }
  }
}

export function playTextTick(context: AudioContext) {
  const time = context.currentTime
  const tone = context.createOscillator()
  const gain = context.createGain()
  tone.type = 'triangle'
  tone.frequency.value = 520
  gain.gain.setValueAtTime(.011, time)
  gain.gain.exponentialRampToValueAtTime(.0001, time + .035)
  tone.connect(gain).connect(context.destination)
  tone.start(time)
  tone.stop(time + .038)
  tone.onended = () => { tone.disconnect(); gain.disconnect() }
}

export function playEncounterCue(context: AudioContext) {
  const time = context.currentTime
  const tone = context.createOscillator()
  const volume = context.createGain()
  tone.type = 'square'
  for (const [i, hz] of [392, 587, 523, 784, 659, 988].entries()) {
    tone.frequency.setValueAtTime(hz, time + i * .047)
  }
  volume.gain.setValueAtTime(.027, time)
  volume.gain.exponentialRampToValueAtTime(.001, time + .36)
  tone.connect(volume).connect(context.destination)
  tone.start(time)
  tone.stop(time + .37)
  tone.onended = () => { tone.disconnect(); volume.disconnect() }
}
