
class AudioService {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = localStorage.getItem('2048-muted') === 'true';

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    localStorage.setItem('2048-muted', String(muted));
  }

  getMuted() {
    return this.isMuted;
  }

  private createGain(startTime: number, duration: number, startValue: number) {
    const gain = this.ctx!.createGain();
    gain.gain.setValueAtTime(startValue, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    return gain;
  }

  playMove() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.createGain(now, 0.1, 0.1);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);

    osc.connect(gain);
    gain.connect(this.ctx!.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  playMerge() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx!.currentTime;
    
    // Play two notes for a pleasant chord
    [440, 659.25].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.createGain(now, 0.2, 0.05);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.02);
      osc.stop(now + 0.2);
    });
  }

  playGameOver() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx!.currentTime;
    [150, 120, 90].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.createGain(now + i * 0.15, 0.4, 0.1);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.15);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.15);
      osc.stop(now + i * 0.15 + 0.4);
    });
  }

  playWin() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx!.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.createGain(now + i * 0.1, 0.5, 0.05);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.1);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.5);
    });
  }
}

export const audioService = new AudioService();
