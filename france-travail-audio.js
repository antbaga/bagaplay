const themes = {
  agency: {lead:[64,67,69,67, 63,64,59,0, 62,65,67,70, 69,65,63,59], bass:[45,45,43,43,41,41,40,40], beat:.267},
  people: {lead:[67,71,74,0, 76,74,71,69, 64,67,71,67, 66,69,62,0], bass:[43,47,45,42,40,43,38,38], beat:.31},
  chaos: {lead:[60,66,63,66, 59,65,56,0, 60,63,66,72, 71,65,59,56], bass:[36,39,35,38,36,39,35,32], beat:.24}
};

export function deskAudio(c, theme) {
  let step = 0, clock = 0, voices = new Set();
  function note(frequency, end, seconds, shape, gain, offset = 0) {
    if (!gain) return;
    const audio = c.audio();
    if (!audio) return;
    const at = audio.currentTime + offset;
    const voice = audio.createOscillator(), envelope = audio.createGain();
    voice.type = shape;
    voice.frequency.setValueAtTime(frequency, at);
    voice.frequency.exponentialRampToValueAtTime(end, at + seconds);
    envelope.gain.setValueAtTime(.001, at);
    envelope.gain.linearRampToValueAtTime(gain, at + .012);
    envelope.gain.exponentialRampToValueAtTime(.001, at + seconds);
    voice.connect(envelope).connect(audio.destination);
    voices.add(voice);
    voice.onended = () => { voices.delete(voice); voice.disconnect(); envelope.disconnect(); };
    voice.start(at);
    voice.stop(at + seconds);
  }
  const pitch = midi => 440 * 2 ** ((midi - 69) / 12);
  return {
    tick(dt, chaos, gain) {
      if (!gain || c.isPaused()) return;
      clock -= dt;
      if (clock > 0) return;
      const track = themes[chaos >= 8 ? 'chaos' : theme];
      clock += track.beat;
      const lead = track.lead[step % track.lead.length];
      if (lead) note(pitch(lead), pitch(lead - .11), .18, 'triangle', .025 * gain);
      if (step % 2 === 0) {
        const low = pitch(track.bass[Math.floor(step / 2) % track.bass.length]);
        note(low, low, .22, 'sine', .044 * gain);
      }
      if (step % 4 === 3) note(380, 125, .05, 'square', .007 * gain);
      step++;
    },
    effect(kind, level) {
      const fx = (a,b,t,w,g,delay) => note(a,b,t,w,g * level,delay);
      if (kind === 'stamp') {
        fx(189,44,.12,'square',.075);
        fx(600,180,.055,'triangle',.04,.03);
      }
      if (kind === 'ring') for (const delay of [0,.16,.44,.60]) {
        fx(494,490,.105,'triangle',.055,delay);
        fx(659,660,.105,'square',.023,delay);
      }
      if (kind === 'door') {
        fx(128,70,.15,'triangle',.072);
        fx(402,238,.18,'sawtooth',.019,.10);
      }
      if (kind === 'talk') for (const delay of [0,.05,.12]) fx(260+Math.random()*180,190,.066,'triangle',.032,delay);
      if (kind === 'fax') for (let i=0;i<5;i++) fx(321+i*180,140+i*75,.092,'square',.021,i*.058);
      if (kind === 'coffee') for (let i=0;i<7;i++) fx(95+i*19,60,.13,'sine',.065,i*.043);
      if (kind === 'end') [523,622,587,392].forEach((f,i)=>fx(f,f*.98,.25,'triangle',.08,i*.13));
    },
    stop() {
      for (const voice of voices) voice.stop();
      voices.clear();
    }
  };
}
