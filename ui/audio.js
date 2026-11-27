let audio;
export function chime(muted) {
  if (muted) return;
  try {
    audio ||= new AudioContext();
    void audio.resume().catch(()=>{});
    for (const [i,n] of [440,660].entries()) {
      const oscillator=audio.createOscillator();
      const gain=audio.createGain();
      const time=audio.currentTime+i*.08;
      oscillator.frequency.value=n;
      oscillator.connect(gain).connect(audio.destination);
      gain.gain.setValueAtTime(.07,time);
      gain.gain.exponentialRampToValueAtTime(.001,time+.17);
      oscillator.start(time);
      oscillator.stop(time+.18);
    }
  } catch { /* Interaction remains available without sound. */ }
}
