// Cyberquarium // Synthwave Hack-Tank Game Code

// Web Audio API Synthesizer for Retro-Futuristic Sound FX
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
  }

  playLaser() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let osc = this.ctx.createOscillator();
    let gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playCoin() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let now = this.ctx.currentTime;
    let osc1 = this.ctx.createOscillator();
    let osc2 = this.ctx.createOscillator();
    let gain = this.ctx.createGain();
    
    osc1.type = 'square';
    osc2.type = 'sine';
    
    osc1.frequency.setValueAtTime(523.25, now); // C5
    osc1.frequency.setValueAtTime(659.25, now + 0.08); // E5
    osc1.frequency.setValueAtTime(783.99, now + 0.16); // G5
    osc1.frequency.setValueAtTime(1046.50, now + 0.24); // C6
    
    osc2.frequency.setValueAtTime(1046.50, now);
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.24);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  }

  playFeed() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let osc = this.ctx.createOscillator();
    let gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.setValueAtTime(450, this.ctx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playGrow() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let osc = this.ctx.createOscillator();
    let gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.35);
    
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playAlarm() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let now = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      let osc = this.ctx.createOscillator();
      let gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now + i * 0.3);
      osc.frequency.linearRampToValueAtTime(440, now + i * 0.3 + 0.15);
      osc.frequency.linearRampToValueAtTime(220, now + i * 0.3 + 0.3);
      
      gain.gain.setValueAtTime(0.0, now + i * 0.3);
      gain.gain.linearRampToValueAtTime(0.08, now + i * 0.3 + 0.05);
      gain.gain.linearRampToValueAtTime(0.08, now + i * 0.3 + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.3 + 0.3);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + i * 0.3);
      osc.stop(now + i * 0.3 + 0.3);
    }
  }

  playExplosion() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let now = this.ctx.currentTime;
    
    // Low frequency thump
    let osc = this.ctx.createOscillator();
    let oscGain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.exponentialRampToValueAtTime(10, now + 0.4);
    
    oscGain.gain.setValueAtTime(0.2, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.4);
    
    // Noise buffer generation for static crunch
    let bufferSize = this.ctx.sampleRate * 0.4; // 0.4 seconds
    let buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    let data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    let noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    // Bandpass filter
    let filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.exponentialRampToValueAtTime(100, now + 0.4);
    
    let noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    
    noise.start(now);
    noise.stop(now + 0.4);
  }

  playSad() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let now = this.ctx.currentTime;
    let notes = [329.63, 293.66, 261.63, 220.00]; // E4, D4, C4, A3
    
    notes.forEach((freq, idx) => {
      let osc = this.ctx.createOscillator();
      let gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.2);
      
      gain.gain.setValueAtTime(0.1, now + idx * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.2 + 0.35);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.2);
      osc.stop(now + idx * 0.2 + 0.35);
    });
  }

  playVictory() {
    if (this.muted || !this.ctx) return;
    this.init();
    
    let now = this.ctx.currentTime;
    let chord1 = [261.63, 329.63, 392.00, 523.25]; // C major
    let chord2 = [349.23, 440.00, 523.25, 698.46]; // F major
    let chord3 = [392.00, 493.88, 587.33, 783.99]; // G major
    let chord4 = [523.25, 659.25, 783.99, 1046.50]; // C5 major
    
    let chords = [chord1, chord2, chord3, chord4];
    
    chords.forEach((chord, idx) => {
      chord.forEach(freq => {
        let osc = this.ctx.createOscillator();
        let gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.18);
        
        gain.gain.setValueAtTime(0.04, now + idx * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.18 + 0.3);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(now + idx * 0.18);
        osc.stop(now + idx * 0.18 + 0.3);
      });
    });
  }
}

const sfx = new SoundFX();

// -------------------------------------------------------------
// GAME CLASSES
// -------------------------------------------------------------

// Neon Particle Class for Visual Effects
class Particle {
  constructor(x, y, color, type = 'spark') {
    this.x = x;
    this.y = y;
    this.color = color;
    this.type = type;
    this.alpha = 1;
    this.life = 1.0;
    
    if (type === 'laser') {
      this.vx = (Math.random() - 0.5) * 6;
      this.vy = (Math.random() - 0.5) * 6;
      this.decay = 0.05 + Math.random() * 0.05;
      this.size = 2 + Math.random() * 2;
    } else if (type === 'eat') {
      this.vx = (Math.random() - 0.5) * 3;
      this.vy = (Math.random() - 0.5) * 3;
      this.decay = 0.03;
      this.size = 3 + Math.random() * 3;
    } else if (type === 'explosion') {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.decay = 0.02 + Math.random() * 0.02;
      this.size = 3 + Math.random() * 4;
    } else { // default spark
      this.vx = (Math.random() - 0.5) * 4;
      this.vy = (Math.random() - 0.5) * 4;
      this.decay = 0.04;
      this.size = 1.5 + Math.random() * 2;
    }
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
    this.alpha = Math.max(0, this.life);
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.fillStyle = this.color;
    
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Data Packet (Food) Class
class DataPacket {
  constructor(x, y, valueLevel) {
    this.x = x;
    this.y = y;
    this.valueLevel = valueLevel; // 1 (Green), 2 (Cyan), 3 (Yellow)
    this.vy = 1.2 + (valueLevel * 0.2); // falls slightly faster at higher levels
    this.width = 12;
    this.height = 12;
    this.angle = Math.random() * Math.PI;
    this.rotationSpeed = 0.02 + Math.random() * 0.03;
    this.collected = false;
    this.onBottom = false;
    this.life = 1.0; // fades away on bottom
    
    // Choose neon color based on level
    if (valueLevel === 1) {
      this.color = '#39ff14'; // neon green
    } else if (valueLevel === 2) {
      this.color = '#00f0ff'; // neon cyan
    } else {
      this.color = '#ffaa00'; // neon gold
    }
  }

  update(canvasHeight) {
    if (this.y < canvasHeight - 45) {
      this.y += this.vy;
      this.angle += this.rotationSpeed;
    } else {
      this.onBottom = true;
      this.life -= 0.002; // degrades slowly
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.color;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.lineWidth = 2;
    
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    
    // Draw neon floppy/packet square
    ctx.beginPath();
    ctx.rect(-this.width/2, -this.height/2, this.width, this.height);
    ctx.fill();
    ctx.stroke();
    
    // Draw inside lines/details
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-this.width/4, -this.height/4);
    ctx.lineTo(this.width/4, -this.height/4);
    ctx.moveTo(-this.width/4, 0);
    ctx.lineTo(this.width/4, 0);
    ctx.stroke();
    
    ctx.restore();
  }
}

// Credits (Coins dropped by fish)
class Credit {
  constructor(x, y, value) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = -1.5; // slight pop up initially
    this.value = value;
    this.collected = false;
    this.onBottom = false;
    this.bounceTimer = Math.random() * Math.PI;
    this.life = 1.0; // decays slowly on bottom
    this.target = null; // for magnetic pull
    
    // Set colors based on tier
    if (value < 30) {
      this.color = '#39ff14'; // green bit ($15)
      this.label = '01';
      this.size = 10;
    } else if (value < 90) {
      this.color = '#00f0ff'; // cyan chunk ($35)
      this.label = 'FX';
      this.size = 14;
    } else if (value < 200) {
      this.color = '#ffaa00'; // gold token ($100)
      this.label = 'BTC';
      this.size = 18;
    } else {
      this.color = '#ff007f'; // magenta crypto token ($250)
      this.label = 'MNE';
      this.size = 20;
    }
  }

  update(canvasHeight, mouseX, mouseY) {
    // Magnetic collection logic
    if (this.target) {
      // Pull toward specific target (daemon helper)
      const dx = this.target.x - this.x;
      const dy = this.target.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 15) {
        this.collected = true;
      } else {
        const speed = 6;
        this.x += (dx / dist) * speed;
        this.y += (dy / dist) * speed;
      }
      return;
    }

    // Pull toward mouse if close enough (player grab)
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const mouseDist = Math.hypot(dx, dy);
    if (mouseDist < 80) { // Hover magnet radius
      const speed = 7 * (1 - mouseDist / 80) + 1;
      this.x += (dx / mouseDist) * speed;
      this.y += (dy / mouseDist) * speed;
      if (mouseDist < 20) {
        this.collected = true;
      }
      return;
    }

    // Normal physics
    if (this.y < canvasHeight - 40) {
      this.y += this.vy;
      this.x += this.vx;
      
      // decelerate horizontal & vertical pop
      this.vy = Math.min(2.0, this.vy + 0.1);
      this.vx *= 0.98;
    } else {
      this.onBottom = true;
      this.life -= 0.0025; // decays
      // Gentle floating bobble
      this.bounceTimer += 0.05;
      this.y = (canvasHeight - 40) + Math.sin(this.bounceTimer) * 2;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.color;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.lineWidth = 2.5;
    
    // Draw hexagon token
    ctx.beginPath();
    const sides = 6;
    for (let i = 0; i <= sides; i++) {
      const angle = (i / sides) * Math.PI * 2 + Math.PI / 6;
      const sx = this.x + Math.cos(angle) * this.size;
      const sy = this.y + Math.sin(angle) * this.size;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Inner binary label text
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${this.size * 0.65}px 'Share Tech Mono'`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.label, this.x, this.y);
    
    ctx.restore();
  }
}

// Cyber Fish Entity
class CyberFish {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 3;
    this.vy = (Math.random() - 0.5) * 3;
    
    this.sizeLevel = 0; // 0 = Byte, 1 = Kilobyte, 2 = Megabyte
    this.eatingCount = 0;
    this.targetEatingCount = 5; // eats 5 packets to grow to next tier
    
    // Hunger stats
    this.hunger = 100; // max hunger. 0 = dead
    this.hungerThreshold = 60; // starts looking for food
    
    // Wandering stats
    this.tx = Math.random() * 900 + 50;
    this.ty = Math.random() * 500 + 100;
    this.wanderTimer = 0;
    
    // Drawing details
    this.color = '#00f0ff'; // Cyan base
    this.trail = [];
    this.maxTrailLength = 12;
    
    // Left/Right orientation
    this.facingLeft = this.vx < 0;
    
    // Dropping coin timer
    this.dropTimer = 800 + Math.random() * 1000;
  }

  update(canvasWidth, canvasHeight, packets, viruses, fishList, particles) {
    // Decrease hunger
    this.hunger -= 0.05;
    if (this.hunger <= 0) {
      return false; // Fish died of hunger
    }

    // Set colors and properties based on growth
    if (this.sizeLevel === 0) {
      this.color = '#00f0ff'; // Cyan
      this.maxTrailLength = 10;
      this.baseSize = 10;
    } else if (this.sizeLevel === 1) {
      this.color = '#ff007f'; // Pink
      this.maxTrailLength = 16;
      this.baseSize = 15;
    } else if (this.sizeLevel === 2) {
      this.color = '#ffaa00'; // Gold
      this.maxTrailLength = 22;
      this.baseSize = 20;
    } else {
      this.color = '#39ff14'; // Neon Green [NEW]
      this.maxTrailLength = 28;
      this.baseSize = 26; // Bigger size
    }

    // Maintain trail positions
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > this.maxTrailLength) {
      this.trail.shift();
    }

    // AI DECISION MAKING
    let dx = 0;
    let dy = 0;
    
    // 1. Flee from Viruses
    let nearestVirus = null;
    let minDistVirus = 300; // detection radius
    viruses.forEach(v => {
      let d = Math.hypot(v.x - this.x, v.y - this.y);
      if (d < minDistVirus) {
        minDistVirus = d;
        nearestVirus = v;
      }
    });

    if (nearestVirus) {
      // Swim away from virus
      dx = this.x - nearestVirus.x;
      dy = this.y - nearestVirus.y;
      const len = Math.hypot(dx, dy);
      if (len > 0) {
        this.vx += (dx / len) * 0.35;
        this.vy += (dy / len) * 0.35;
      }
    } 
    // 2. Seek Food if hungry
    else if (this.hunger < this.hungerThreshold && packets.length > 0) {
      let nearestFood = null;
      let minDistFood = Infinity;
      
      packets.forEach(p => {
        if (!p.collected) {
          let d = Math.hypot(p.x - this.x, p.y - this.y);
          if (d < minDistFood) {
            minDistFood = d;
            nearestFood = p;
          }
        }
      });

      if (nearestFood) {
        dx = nearestFood.x - this.x;
        dy = nearestFood.y - this.y;
        
        // Swim toward food
        const len = Math.hypot(dx, dy);
        const eatRadius = this.baseSize + 12; // Dynamic eating radius based on fish size
        if (len > eatRadius) {
          this.vx += (dx / len) * 0.25;
          this.vy += (dy / len) * 0.25;
        } else {
          // Eat food!
          nearestFood.collected = true;
          this.hunger = Math.min(100, this.hunger + 40);
          this.eatingCount += nearestFood.valueLevel; // food value level feeds faster
          sfx.playFeed();
          
          // Grow up logic (Allows growing to tier 3: Gigabyte Green Fish)
          if (this.sizeLevel < 3 && this.eatingCount >= this.targetEatingCount) {
            this.sizeLevel++;
            this.eatingCount = 0;
            this.targetEatingCount += 3;
            sfx.playGrow();
          }
        }
      }
    } 
    // 3. Just wander around
    else {
      this.wanderTimer--;
      if (this.wanderTimer <= 0 || Math.hypot(this.tx - this.x, this.ty - this.y) < 30) {
        this.tx = Math.random() * (canvasWidth - 100) + 50;
        this.ty = Math.random() * (canvasHeight - 150) + 80;
        this.wanderTimer = 180 + Math.random() * 200; // pick new wander target in 3-6 secs
      }
      
      dx = this.tx - this.x;
      dy = this.ty - this.y;
      const len = Math.hypot(dx, dy);
      if (len > 0) {
        this.vx += (dx / len) * 0.08;
        this.vy += (dy / len) * 0.08;
      }
    }

    // Limit maximum speed
    const maxSpeed = nearestVirus ? 4.5 : 2.5;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    // Apply friction/drag
    this.vx *= 0.98;
    this.vy *= 0.98;

    // Apply position updates
    this.x += this.vx;
    this.y += this.vy;

    // Boundaries check
    if (this.x < 30) { this.x = 30; this.vx *= -0.5; }
    if (this.x > canvasWidth - 30) { this.x = canvasWidth - 30; this.vx *= -0.5; }
    if (this.y < 50) { this.y = 50; this.vy *= -0.5; }
    if (this.y > canvasHeight - 38) { this.y = canvasHeight - 38; this.vy *= -0.5; } // Let fish swim closer to floor

    // Orientation
    if (Math.abs(this.vx) > 0.2) {
      this.facingLeft = this.vx < 0;
    }

    // Credit dropping timers
    this.dropTimer--;
    return true; // Fish stays alive
  }

  shouldDropCredit() {
    if (this.dropTimer <= 0) {
      // Reset timer (12-25 seconds depending on size)
      this.dropTimer = 700 + Math.random() * 700 - (this.sizeLevel * 100);
      return true;
    }
    return false;
  }

  getCreditValue() {
    if (this.sizeLevel === 0) return 15;
    if (this.sizeLevel === 1) return 35;
    if (this.sizeLevel === 2) return 100;
    return 250; // Neon Green Gigabyte fish drops heavy Crypto-Tokens!
  }

  draw(ctx) {
    ctx.save();
    
    // Draw neon trail path
    if (this.trail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = 0.3;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.stroke();
    }

    // Draw main fish vector polygon
    ctx.translate(this.x, this.y);
    if (!this.facingLeft) {
      ctx.scale(-1, 1); // Flip facing direction
    }
    
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.color;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.lineWidth = 2.5;
    
    const size = this.baseSize;

    // Draw stylized low-poly neon space fish
    ctx.beginPath();
    // Head tip
    ctx.moveTo(size * 1.2, 0);
    // Top forehead
    ctx.lineTo(size * 0.5, -size * 0.6);
    // Back dorsal
    ctx.lineTo(-size * 0.4, -size * 0.4);
    // Tail start
    ctx.lineTo(-size * 1.0, -size * 0.15);
    // Tail fin top
    ctx.lineTo(-size * 1.5, -size * 0.8);
    // Tail fin center indent
    ctx.lineTo(-size * 1.3, 0);
    // Tail fin bottom
    ctx.lineTo(-size * 1.5, size * 0.8);
    // Tail bottom start
    ctx.lineTo(-size * 1.0, size * 0.15);
    // Belly
    ctx.lineTo(-size * 0.4, size * 0.4);
    // Chin
    ctx.lineTo(size * 0.5, size * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Draw glowing tech eyes / circuitry details
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(size * 0.6, -size * 0.15, size * 0.1, 0, Math.PI * 2);
    ctx.stroke();
    
    // Add side circuit panel detail
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(size * 0.1, -size * 0.1);
    ctx.lineTo(-size * 0.4, -size * 0.1);
    ctx.lineTo(-size * 0.6, size * 0.15);
    ctx.stroke();
    
    // Hunger indicator (soft red blinking dot if hungry)
    if (this.hunger < this.hungerThreshold) {
      const isBlinking = Math.floor(Date.now() / 250) % 2 === 0;
      if (isBlinking) {
        ctx.fillStyle = '#ff003c';
        ctx.beginPath();
        ctx.arc(-size * 0.3, size * 0.05, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    ctx.restore();
  }
}

// Malware/Virus class
class Virus {
  constructor(x, y, speedMult = 1.0) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 1.2;
    this.vy = (Math.random() - 0.5) * 1.2;
    this.hp = 100;
    this.maxHp = 100;
    this.damageFlash = 0;
    this.hitSlowdown = 1.0; // Stagger effect when hit
    
    this.target = null;
    this.width = 40;
    this.height = 40;
    this.angle = 0;
    this.pulse = 0;
    this.speedMult = speedMult;
    
    // Neon Red Theme
    this.color = '#ff003c';
  }

  update(canvasWidth, canvasHeight, fishList, shieldActive, shieldDaemon, packets) {
    if (this.damageFlash > 0) this.damageFlash--;

    // Slowly recover from hit slowdown
    this.hitSlowdown = Math.min(1.0, this.hitSlowdown + 0.015);

    this.angle += 0.03;
    this.pulse += 0.1;

    // AI Chasing closest fish
    let targetFish = null;
    let minDist = Infinity;
    
    fishList.forEach(fish => {
      let d = Math.hypot(fish.x - this.x, fish.y - this.y);
      if (d < minDist) {
        minDist = d;
        targetFish = fish;
      }
    });

    // Check if Shield Daemon blocks the path
    let beingBlocked = false;
    if (shieldActive && shieldDaemon) {
      const dToShield = Math.hypot(shieldDaemon.x - this.x, shieldDaemon.y - this.y);
      if (dToShield < shieldDaemon.deflectRadius) {
        // Collided with shield barrier!
        beingBlocked = true;
        // Push virus back hard
        const pushX = this.x - shieldDaemon.x;
        const pushY = this.y - shieldDaemon.y;
        const len = Math.hypot(pushX, pushY);
        this.vx = (pushX / len) * 8;
        this.vy = (pushY / len) * 8;
        shieldDaemon.triggerDeflection();
        sfx.playLaser();
      }
    }

    if (!beingBlocked && targetFish) {
      // Steer toward target fish
      const dx = targetFish.x - this.x;
      const dy = targetFish.y - this.y;
      const len = Math.hypot(dx, dy);
      
      if (len > 15) {
        // Smoother, slower tracking
        this.vx += (dx / len) * 0.05 * this.speedMult * this.hitSlowdown;
        this.vy += (dy / len) * 0.05 * this.speedMult * this.hitSlowdown;
      } else {
        // Consume fish!
        const fishIndex = fishList.indexOf(targetFish);
        if (fishIndex > -1) {
          fishList.splice(fishIndex, 1);
          sfx.playExplosion();
        }
      }
    } else if (!targetFish) {
      // Float randomly if no fish left
      this.vx += (Math.random() - 0.5) * 0.15;
      this.vy += (Math.random() - 0.5) * 0.15;
    }

    // Limit maximum speed (Reduced base maxSpeed from 3.5 to 1.5)
    const maxSpeed = 1.5 * this.speedMult * this.hitSlowdown;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.x += this.vx;
    this.y += this.vy;

    // Boundaries
    if (this.x < 30) { this.x = 30; this.vx *= -1; }
    if (this.x > canvasWidth - 30) { this.x = canvasWidth - 30; this.vx *= -1; }
    if (this.y < 50) { this.y = 50; this.vy *= -1; }
    if (this.y > canvasHeight - 50) { this.y = canvasHeight - 50; this.vy *= -1; }
  }

  takeDamage(amount) {
    this.hp -= amount;
    this.damageFlash = 6; // flash white for 6 frames
    this.hitSlowdown = 0.2; // Drop to 20% speed momentarily
    sfx.playLaser();
    return this.hp <= 0;
  }

  draw(ctx) {
    ctx.save();
    
    // Outer glitchy rings
    const pulseRadius = 20 + Math.sin(this.pulse) * 4;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    
    ctx.shadowBlur = this.damageFlash > 0 ? 30 : 15;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.damageFlash > 0 ? '#ffffff' : this.color;
    ctx.lineWidth = 2.5;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    
    // Draw wireframe skull/glitchy polygon shape
    ctx.beginPath();
    const spikes = 8;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? pulseRadius : pulseRadius * 0.5;
      const angle = (i / spikes) * Math.PI;
      // Add slight glitch jitter offsets
      const jitterX = (Math.random() - 0.5) * 2;
      const jitterY = (Math.random() - 0.5) * 2;
      const sx = Math.cos(angle) * r + jitterX;
      const sy = Math.sin(angle) * r + jitterY;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw inner threat center grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-pulseRadius * 0.4, 0);
    ctx.lineTo(pulseRadius * 0.4, 0);
    ctx.moveTo(0, -pulseRadius * 0.4);
    ctx.lineTo(0, pulseRadius * 0.4);
    ctx.stroke();
    
    // Draw HP bar directly above virus
    ctx.restore();
    
    if (this.hp < this.maxHp) {
      ctx.save();
      const barW = 40;
      const barH = 4;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(this.x - barW/2, this.y - 35, barW, barH);
      
      ctx.fillStyle = '#ff003c';
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#ff003c';
      ctx.fillRect(this.x - barW/2, this.y - 35, barW * (this.hp / this.maxHp), barH);
      ctx.restore();
    }
  }
}

// Cyber-Turtle class (Carnivore equivalent)
class CyberTurtle {
  constructor(x, y) {
    console.log("Spawning new CyberTurtle at:", x, y);
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 2.0;
    this.vy = (Math.random() - 0.5) * 2.0;
    this.hunger = 100;
    this.hungerThreshold = 70;
    this.color = '#ff007f'; // Magenta
    this.trail = [];
    this.maxTrailLength = 15;
    this.facingLeft = this.vx < 0;
    this.dropTimer = 900 + Math.random() * 800; // drops every 15-30 secs
    this.baseSize = 16;
    this.flipperOsc = Math.random() * Math.PI; // Oscillating timer for turtle swimming flippers
    
    // Wandering
    this.tx = Math.random() * 900 + 50;
    this.ty = Math.random() * 500 + 100;
    this.wanderTimer = 0;
  }

  update(canvasWidth, canvasHeight, packets, viruses, fishList, particles) {
    this.hunger -= 0.035; // Starves slightly slower than guppies
    if (this.hunger <= 0) {
      return false; // Died of hunger
    }

    this.flipperOsc += 0.15; // flipper paddling motion

    // Maintain trail positions
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > this.maxTrailLength) {
      this.trail.shift();
    }

    let dx = 0;
    let dy = 0;

    // 1. Flee from Viruses
    let nearestVirus = null;
    let minDistVirus = 300;
    viruses.forEach(v => {
      let d = Math.hypot(v.x - this.x, v.y - this.y);
      if (d < minDistVirus) {
        minDistVirus = d;
        nearestVirus = v;
      }
    });

    if (nearestVirus) {
      dx = this.x - nearestVirus.x;
      dy = this.y - nearestVirus.y;
      const len = Math.hypot(dx, dy);
      if (len > 0) {
        this.vx += (dx / len) * 0.35;
        this.vy += (dy / len) * 0.35;
      }
    }
    // 2. Hunt small guppies if hungry
    else if (this.hunger < this.hungerThreshold && fishList.length > 0) {
      let nearestGuppy = null;
      let minDistGuppy = Infinity;
      
      fishList.forEach(f => {
        // Only target small Data-Guppies (sizeLevel === 0)
        if (f instanceof CyberFish && f.sizeLevel === 0) {
          let d = Math.hypot(f.x - this.x, f.y - this.y);
          if (d < minDistGuppy) {
            minDistGuppy = d;
            nearestGuppy = f;
          }
        }
      });

      if (nearestGuppy) {
        dx = nearestGuppy.x - this.x;
        dy = nearestGuppy.y - this.y;
        const len = Math.hypot(dx, dy);
        
        const eatRadius = this.baseSize + 12;
        if (len > eatRadius) {
          this.vx += (dx / len) * 0.28;
          this.vy += (dy / len) * 0.28;
        } else {
          // Eat guppy!
          const idx = fishList.indexOf(nearestGuppy);
          if (idx > -1) {
            fishList.splice(idx, 1);
            this.hunger = Math.min(100, this.hunger + 60);
            sfx.playFeed();
            
            // Drop eat particles
            for (let i = 0; i < 8; i++) {
              particles.push(new Particle(this.x, this.y, '#ff007f', 'eat'));
            }
          }
        }
      } else {
        this.wander(canvasWidth, canvasHeight);
      }
    }
    // 3. Wandering
    else {
      this.wander(canvasWidth, canvasHeight);
    }

    // Limit speed
    const maxSpeed = nearestVirus ? 4.0 : 2.2;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.vx *= 0.98;
    this.vy *= 0.98;
    this.x += this.vx;
    this.y += this.vy;

    // Boundaries
    if (this.x < 30) { this.x = 30; this.vx *= -0.5; }
    if (this.x > canvasWidth - 30) { this.x = canvasWidth - 30; this.vx *= -0.5; }
    if (this.y < 50) { this.y = 50; this.vy *= -0.5; }
    if (this.y > canvasHeight - 38) { this.y = canvasHeight - 38; this.vy *= -0.5; }

    if (Math.abs(this.vx) > 0.2) {
      this.facingLeft = this.vx < 0;
    }

    this.dropTimer--;
    return true;
  }

  wander(canvasWidth, canvasHeight) {
    this.wanderTimer--;
    if (this.wanderTimer <= 0 || Math.hypot(this.tx - this.x, this.ty - this.y) < 30) {
      this.tx = Math.random() * (canvasWidth - 100) + 50;
      this.ty = Math.random() * (canvasHeight - 150) + 80;
      this.wanderTimer = 180 + Math.random() * 200;
    }
    const dx = this.tx - this.x;
    const dy = this.ty - this.y;
    const len = Math.hypot(dx, dy);
    if (len > 0) {
      this.vx += (dx / len) * 0.07;
      this.vy += (dy / len) * 0.07;
    }
  }

  shouldDropCredit() {
    if (this.dropTimer <= 0) {
      this.dropTimer = 900 + Math.random() * 900;
      return true;
    }
    return false;
  }

  getCreditValue() {
    return 250; // High value token
  }

  draw(ctx) {
    ctx.save();
    
    // Draw trail
    if (this.trail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2.0;
      ctx.globalAlpha = 0.25;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.stroke();
    }

    ctx.translate(this.x, this.y);
    if (!this.facingLeft) {
      ctx.scale(-1, 1);
    }

    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.0;

    const size = this.baseSize;
    const flipperAngle = Math.sin(this.flipperOsc) * 0.4;

    // 1. Draw Flippers (Draw behind shell)
    ctx.save();
    ctx.fillStyle = 'rgba(0, 240, 255, 0.4)';
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 1.5;

    // Front top flipper
    ctx.save();
    ctx.translate(size * 0.4, -size * 0.6);
    ctx.rotate(-0.5 + flipperAngle);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.6, size * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Front bottom flipper
    ctx.save();
    ctx.translate(size * 0.4, size * 0.6);
    ctx.rotate(0.5 - flipperAngle);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.6, size * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Rear top flipper
    ctx.save();
    ctx.translate(-size * 0.6, -size * 0.5);
    ctx.rotate(-0.2 - flipperAngle * 0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.4, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Rear bottom flipper
    ctx.save();
    ctx.translate(-size * 0.6, size * 0.5);
    ctx.rotate(0.2 + flipperAngle * 0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.4, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();

    // 2. Draw Head (glowing cyan dome on front)
    ctx.save();
    ctx.fillStyle = 'rgba(0, 240, 255, 0.8)';
    ctx.strokeStyle = '#00f0ff';
    ctx.beginPath();
    ctx.arc(size * 0.9, 0, size * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Head optic sensor eye
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(size * 1.0, -2, 2, 0, Math.PI * 2);
    ctx.arc(size * 1.0, 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Draw Tail
    ctx.beginPath();
    ctx.moveTo(-size * 0.8, 0);
    ctx.lineTo(-size * 1.3, 0);
    ctx.stroke();

    // 4. Draw Hexagonal Shell (Magenta)
    ctx.fillStyle = 'rgba(18, 14, 38, 0.9)';
    ctx.beginPath();
    const sides = 6;
    for (let i = 0; i <= sides; i++) {
      const angle = (i / sides) * Math.PI * 2;
      const sx = Math.cos(angle) * size * 0.8;
      const sy = Math.sin(angle) * size * 0.8;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw inner shell circuit pattern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.4, 0, Math.PI * 2);
    ctx.moveTo(-size * 0.4, 0); ctx.lineTo(size * 0.4, 0);
    ctx.moveTo(0, -size * 0.4); ctx.lineTo(0, size * 0.4);
    ctx.stroke();

    // Central reactor led
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();

    if (this.hunger < this.hungerThreshold) {
      const isBlinking = Math.floor(Date.now() / 250) % 2 === 0;
      if (isBlinking) {
        ctx.fillStyle = '#ff003c';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }
}

// Trojan Worm segmented virus threat class
class TrojanWorm {
  constructor(x, y, speedMult = 1.0) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 1.0;
    this.vy = (Math.random() - 0.5) * 1.0;
    this.hp = 150;
    this.maxHp = 150;
    this.damageFlash = 0;
    this.hitSlowdown = 1.0;
    this.speedMult = speedMult;
    this.color = '#ffaa00'; // Neon yellow-orange
    
    // worm segment coordinate history
    this.history = [];
    for (let i = 0; i < 40; i++) {
      this.history.push({ x: x, y: y });
    }
  }

  update(canvasWidth, canvasHeight, fishList, shieldActive, shieldDaemon, packets) {
    if (this.damageFlash > 0) this.damageFlash--;

    // Recover hit slowdown
    this.hitSlowdown = Math.min(1.0, this.hitSlowdown + 0.012);

    // Segment history drag
    this.history.push({ x: this.x, y: this.y });
    if (this.history.length > 40) {
      this.history.shift();
    }

    // AI logic: Seek data packets first, compete with fish!
    let targetFood = null;
    let minDistFood = Infinity;
    
    packets.forEach(p => {
      if (!p.collected && !p.onBottom) {
        let d = Math.hypot(p.x - this.x, p.y - this.y);
        if (d < minDistFood) {
          minDistFood = d;
          targetFood = p;
        }
      }
    });

    let beingBlocked = false;
    if (shieldActive && shieldDaemon) {
      const dToShield = Math.hypot(shieldDaemon.x - this.x, shieldDaemon.y - this.y);
      if (dToShield < shieldDaemon.deflectRadius) {
        beingBlocked = true;
        const pushX = this.x - shieldDaemon.x;
        const pushY = this.y - shieldDaemon.y;
        const len = Math.hypot(pushX, pushY);
        this.vx = (pushX / len) * 7;
        this.vy = (pushY / len) * 7;
        shieldDaemon.triggerDeflection();
        sfx.playLaser();
      }
    }

    if (!beingBlocked) {
      if (targetFood) {
        // Chases dropped packets
        const dx = targetFood.x - this.x;
        const dy = targetFood.y - this.y;
        const len = Math.hypot(dx, dy);
        
        if (len > 15) {
          this.vx += (dx / len) * 0.05 * this.speedMult * this.hitSlowdown;
          this.vy += (dy / len) * 0.05 * this.speedMult * this.hitSlowdown;
        } else {
          // Consume packet
          targetFood.collected = true;
          sfx.playFeed();
        }
      } else if (fishList.length > 0) {
        // Target closest fish if no food
        let targetFish = null;
        let minDist = Infinity;
        fishList.forEach(fish => {
          let d = Math.hypot(fish.x - this.x, fish.y - this.y);
          if (d < minDist) {
            minDist = d;
            targetFish = fish;
          }
        });

        if (targetFish) {
          const dx = targetFish.x - this.x;
          const dy = targetFish.y - this.y;
          const len = Math.hypot(dx, dy);
          
          if (len > 15) {
            this.vx += (dx / len) * 0.04 * this.speedMult * this.hitSlowdown;
            this.vy += (dy / len) * 0.04 * this.speedMult * this.hitSlowdown;
          } else {
            // Consume fish!
            const idx = fishList.indexOf(targetFish);
            if (idx > -1) {
              fishList.splice(idx, 1);
              sfx.playExplosion();
            }
          }
        }
      } else {
        // drift
        this.vx += (Math.random() - 0.5) * 0.15;
        this.vy += (Math.random() - 0.5) * 0.15;
      }
    }

    // Limit speed (Reduced base maxSpeed from 2.0 to 1.2)
    const maxSpeed = 1.2 * this.speedMult * this.hitSlowdown;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.x += this.vx;
    this.y += this.vy;

    // Boundaries check
    if (this.x < 30) { this.x = 30; this.vx *= -1; }
    if (this.x > canvasWidth - 30) { this.x = canvasWidth - 30; this.vx *= -1; }
    if (this.y < 50) { this.y = 50; this.vy *= -1; }
    if (this.y > canvasHeight - 50) { this.y = canvasHeight - 50; this.vy *= -1; }
  }

  takeDamage(amount) {
    this.hp -= amount;
    this.damageFlash = 6;
    this.hitSlowdown = 0.2;
    sfx.playLaser();
    return this.hp <= 0;
  }

  draw(ctx) {
    ctx.save();

    // Draw segment nodes
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.color;
    ctx.fillStyle = 'rgba(10, 8, 20, 0.9)';
    ctx.lineWidth = 2.0;

    const segIndices = [8, 16, 24, 32];
    const segSizes = [7, 9, 11, 13];
    
    for (let i = 0; i < segIndices.length; i++) {
      const idx = segIndices[i];
      const pt = this.history[this.history.length - 1 - idx] || this.history[0];
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, segSizes[i], 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Draw main head
    ctx.translate(this.x, this.y);
    const angle = Math.atan2(this.vy, this.vx);
    ctx.rotate(angle);
    
    ctx.shadowBlur = this.damageFlash > 0 ? 30 : 15;
    ctx.strokeStyle = this.damageFlash > 0 ? '#ffffff' : this.color;
    
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(-6, -14);
    ctx.lineTo(-12, -6);
    ctx.lineTo(-12, 6);
    ctx.lineTo(-6, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(4, -5, 2.5, 0, Math.PI*2);
    ctx.arc(4, 5, 2.5, 0, Math.PI*2);
    ctx.fill();

    ctx.restore();

    // HP Bar
    if (this.hp < this.maxHp) {
      ctx.save();
      const barW = 40;
      const barH = 4;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(this.x - barW/2, this.y - 35, barW, barH);
      
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fillRect(this.x - barW/2, this.y - 35, barW * (this.hp / this.maxHp), barH);
      ctx.restore();
    }
  }
}

// Pet Daemon: Helper (Glitch Jelly coin magnet)
class HelperDaemon {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.angle = 0;
    this.bobble = 0;
    this.target = null;
    this.color = '#b026ff'; // Purple
  }

  update(credits) {
    this.bobble += 0.05;
    this.angle = Math.sin(this.bobble) * 0.15;
    
    // Seek nearest credit
    let nearestCredit = null;
    let minDist = Infinity;
    
    credits.forEach(c => {
      if (!c.collected && !c.target) {
        let d = Math.hypot(c.x - this.x, c.y - this.y);
        if (d < minDist) {
          minDist = d;
          nearestCredit = c;
        }
      }
    });

    if (nearestCredit) {
      this.target = nearestCredit;
      // Tag credit so others don't take it
      nearestCredit.target = this;
      
      const dx = nearestCredit.x - this.x;
      const dy = nearestCredit.y - this.y;
      const dist = Math.hypot(dx, dy);
      
      if (dist > 5) {
        this.vx += (dx / dist) * 0.2;
        this.vy += (dy / dist) * 0.2;
      }
    } else {
      this.target = null;
      // Drift slowly back to center area
      const dx = 512 - this.x;
      const dy = 450 - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 50) {
        this.vx += (dx / dist) * 0.08;
        this.vy += (dy / dist) * 0.08;
      } else {
        this.vx += (Math.random() - 0.5) * 0.15;
        this.vy += (Math.random() - 0.5) * 0.15;
      }
    }

    // Physics limit
    const speed = Math.hypot(this.vx, this.vy);
    const maxSpeed = 3.5;
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.vx *= 0.98;
    this.vy *= 0.98;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.strokeStyle = this.color;
    ctx.fillStyle = 'rgba(18, 14, 38, 0.85)';
    ctx.lineWidth = 2.0;

    // Draw futuristic mechanical helper jelly dome
    ctx.beginPath();
    ctx.arc(0, -5, 12, Math.PI, 0); // dome cap
    ctx.lineTo(12, 5);
    // bottom wavy line
    ctx.quadraticCurveTo(6, 1, 0, 5);
    ctx.quadraticCurveTo(-6, 1, -12, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw moving glowing tentacles
    const offset = Math.sin(this.bobble * 2) * 5;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // left tentacle
    ctx.moveTo(-8, 5);
    ctx.quadraticCurveTo(-10 + offset, 12, -7 + offset * 0.5, 18);
    // center tentacle
    ctx.moveTo(0, 5);
    ctx.quadraticCurveTo(0 - offset, 14, 0 - offset * 0.5, 20);
    // right tentacle
    ctx.moveTo(8, 5);
    ctx.quadraticCurveTo(10 + offset, 12, 7 + offset * 0.5, 18);
    ctx.stroke();
    
    // Draw cyan glowing optic eye
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 5;
    ctx.beginPath();
    ctx.arc(0, -4, 3, 0, Math.PI*2);
    ctx.fill();

    ctx.restore();
  }
}

// Pet Daemon: Shield (Barrier shield around fish)
class ShieldDaemon {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.angle = 0;
    this.pulse = 0;
    this.deflectRadius = 70;
    this.activeBarrier = true;
    this.barrierCooldown = 0;
    this.color = '#00f0ff'; // Cyan
  }

  update(viruses, fishList) {
    this.pulse += 0.05;
    this.angle += 0.015;

    if (this.barrierCooldown > 0) {
      this.barrierCooldown--;
      if (this.barrierCooldown === 0) {
        this.activeBarrier = true;
      }
    }

    // Try to hover directly over the closest fish being targeted by the nearest virus
    let targetFish = null;
    let nearestVirus = null;
    let minDist = Infinity;

    viruses.forEach(v => {
      let d = Math.hypot(v.x - this.x, v.y - this.y);
      if (d < minDist) {
        minDist = d;
        nearestVirus = v;
      }
    });

    if (nearestVirus && fishList.length > 0) {
      // Find fish closest to that virus
      let d2 = Infinity;
      fishList.forEach(f => {
        let d = Math.hypot(nearestVirus.x - f.x, nearestVirus.y - f.y);
        if (d < d2) {
          d2 = d;
          targetFish = f;
        }
      });
    } else if (fishList.length > 0) {
      // Just anchor to the first fish if no viruses
      targetFish = fishList[0];
    }

    if (targetFish) {
      // Move smoothly toward target fish
      const dx = targetFish.x - this.x;
      const dy = targetFish.y - this.y;
      const dist = Math.hypot(dx, dy);
      
      if (dist > 10) {
        this.vx += (dx / dist) * 0.15;
        this.vy += (dy / dist) * 0.15;
      }
    }

    // Speed limit
    const speed = Math.hypot(this.vx, this.vy);
    const maxSpeed = 3.0;
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.vx *= 0.98;
    this.vy *= 0.98;
    this.x += this.vx;
    this.y += this.vy;
  }

  triggerDeflection() {
    this.activeBarrier = false;
    this.barrierCooldown = 300; // 5 seconds disable cooldown
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    
    // Draw defensive barrier field if active
    if (this.activeBarrier) {
      ctx.save();
      ctx.shadowBlur = 20;
      ctx.shadowColor = this.color;
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1.5;
      ctx.fillStyle = 'rgba(0, 240, 255, 0.03)';
      
      ctx.beginPath();
      // pulsating dashed circle
      const r = this.deflectRadius + Math.sin(this.pulse * 3) * 2;
      ctx.setLineDash([8, 12]);
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Draw shield core construct
    ctx.rotate(this.angle);
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.activeBarrier ? this.color : '#555555';
    ctx.strokeStyle = this.activeBarrier ? this.color : '#555555';
    ctx.fillStyle = 'rgba(10, 8, 20, 0.9)';
    ctx.lineWidth = 2.0;

    // Draw spinning shield triangle/hexagon
    ctx.beginPath();
    const sides = 3;
    for (let i = 0; i <= sides; i++) {
      const angle = (i / sides) * Math.PI * 2;
      const sx = Math.cos(angle) * 12;
      const sy = Math.sin(angle) * 12;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // inner white tech circle
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI*2);
    ctx.stroke();

    ctx.restore();
  }
}

// -------------------------------------------------------------
// MAIN GAME CONTROLLER
// -------------------------------------------------------------

class CyberGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    
    // Screen resolution locked logically
    this.canvas.width = 1024;
    this.canvas.height = 658;

    this.credits = 300; // Starting currency
    this.level = 1;
    
    // Game entities arrays
    this.fishList = [];
    this.packets = [];
    this.creditsList = [];
    this.viruses = [];
    this.particles = [];
    
    // Daemon pets toggles
    this.hasHelper = false;
    this.helperDaemon = null;
    this.hasShield = false;
    this.shieldDaemon = null;
    
    // Decryptor progress
    this.decryptorCount = 0;
    this.decryptorPrices = [2000, 3500, 5000];

    // Shop Upgrade Levels & Prices
    this.prices = {
      guppy: 100,
      miner: 1000,
      foodVal: 200,
      foodCap: 300,
      laser: 1000,
      helper: 500,
      shield: 1500,
    };
    
    this.upgrades = {
      foodVal: 1, // Max 3
      foodCap: 1, // Max 5
      laser: 1, // Max 5
    };

    // Game stats/states
    this.isRunning = false;
    this.isPaused = false;
    this.virusWarning = false;
    
    // Virus spawn timelines
    this.virusTimer = 1800; // initially spawn first virus in 30 seconds (1800 frames)
    this.virusHealthMult = 1.0;
    this.virusSpeedMult = 1.0;

    // Mouse Tracking
    this.mouseX = -9999;
    this.mouseY = -9999;
    this.isMouseDown = false;

    this.initEventListeners();
    this.updateHUD();
    this.lastTime = performance.now();
    this.fpsInterval = 1000 / 60; // lock to 60 FPS
    this.threatTimer = 2100; // 35 seconds compromise countdown
    this.gameLoop();
  }

  startNewGame() {
    // Reset Stats
    this.credits = 300;
    this.level = 1;
    this.decryptorCount = 0;
    this.virusHealthMult = 1.0;
    this.virusSpeedMult = 1.0;
    this.virusTimer = 1800;
    this.threatTimer = 2100; // Reset compromise timer to 35 seconds
    
    this.upgrades = { foodVal: 1, foodCap: 1, laser: 1 };
    this.prices = { guppy: 100, miner: 1000, foodVal: 200, foodCap: 300, laser: 1000, helper: 500, shield: 1500 };

    document.getElementById('dot-1').classList.remove('active');
    document.getElementById('dot-2').classList.remove('active');
    document.getElementById('dot-3').classList.remove('active');
    
    // Clear entities
    this.fishList = [];
    this.packets = [];
    this.creditsList = [];
    this.viruses = [];
    this.particles = [];
    
    // Daemons reset
    this.hasHelper = false;
    this.helperDaemon = null;
    this.hasShield = false;
    this.shieldDaemon = null;
    
    document.getElementById('status-helper').style.display = 'none';
    document.getElementById('status-shield').style.display = 'none';

    // Spawn 2 initial guppies
    this.spawnFish(200, 300);
    this.spawnFish(800, 350);

    // Close screen overlay
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.add('hidden');
    
    this.isRunning = true;
    this.isPaused = false;
    
    this.updateHUD();
    sfx.init();
    sfx.playGrow();
  }

  nextLevel() {
    this.level++;
    this.decryptorCount = 0;
    
    // Keep upgrades, but reset tank entities and scale virus difficulty
    this.packets = [];
    this.creditsList = [];
    this.viruses = [];
    this.particles = [];
    
    // Clear DOTS visually
    document.getElementById('dot-1').classList.remove('active');
    document.getElementById('dot-2').classList.remove('active');
    document.getElementById('dot-3').classList.remove('active');
    
    this.virusHealthMult = 1.0 + (this.level - 1) * 0.50;
    this.virusSpeedMult = 1.0 + (this.level - 1) * 0.20;
    this.threatTimer = 2100; // Reset compromise timer to 35 seconds
    this.virusTimer = Math.max(900, 1800 - (this.level - 1) * 200); // spawn sooner

    // Spawn new starting guppies
    this.spawnFish(300, 300);
    this.spawnFish(700, 350);

    document.getElementById('victory-screen').classList.add('hidden');
    this.isRunning = true;
    this.isPaused = false;
    
    this.updateHUD();
    sfx.playGrow();
  }

  spawnFish(x, y) {
    this.fishList.push(new CyberFish(x, y));
  }

  spawnTurtle(x, y) {
    console.log("CyberGame: Spawning Cyber-Turtle at coordinate", x, y);
    this.fishList.push(new CyberTurtle(x, y));
  }

  spawnVirus() {
    sfx.playAlarm();
    
    // Base spawns based on Decryptor count
    let baseCount = 2;
    if (this.decryptorCount === 1) {
      baseCount = 5;
    } else if (this.decryptorCount === 2) {
      baseCount = 6;
    }

    // Fish count failsafe spawns (More >5: +1, >6: +2, >7: +3, >8: +4, >9: +5, >10: +6, >11: +7, >12: +8, >13: +9, >15: +10, >16: +11, >18: +12, >20: +15)
    let extraCount = 0;
    const fishCount = this.fishList.length;
    if (fishCount > 20) {
      extraCount = 15;
    } else if (fishCount > 18) {
      extraCount = 12;
    } else if (fishCount > 16) {
      extraCount = 11;
    } else if (fishCount > 15) {
      extraCount = 10;
    } else if (fishCount > 13) {
      extraCount = 9;
    } else if (fishCount > 12) {
      extraCount = 8;
    } else if (fishCount > 11) {
      extraCount = 7;
    } else if (fishCount > 10) {
      extraCount = 6;
    } else if (fishCount > 9) {
      extraCount = 5;
    } else if (fishCount > 8) {
      extraCount = 4;
    } else if (fishCount > 7) {
      extraCount = 3;
    } else if (fishCount > 6) {
      extraCount = 2;
    } else if (fishCount > 5) {
      extraCount = 1;
    }

    const count = baseCount + extraCount;
    console.log(`Spawning ${count} threats (Base: ${baseCount}, Failsafe: +${extraCount}) for level ${this.level}, decryptor ${this.decryptorCount}`);

    for (let k = 0; k < count; k++) {
      const x = Math.random() * (this.canvas.width - 250) + 100;
      const y = 70 + (k * 22); // slightly staggered Y positions
      
      // Random hardness factor (between 1.0 and 1.35) for variety
      const randomHardness = 1.0 + Math.random() * 0.35;
      
      let spawnTrojan = false;
      if (this.decryptorCount === 0) {
        spawnTrojan = false; // standard Virus only
      } else if (this.decryptorCount === 1) {
        spawnTrojan = (k % 2 === 1); // staggered mix of Viruses & Trojan-Worms
      } else {
        spawnTrojan = (Math.random() < 0.5); // random combinations of Viruses & Trojans
      }
      
      if (spawnTrojan) {
        const v = new TrojanWorm(x, y, this.virusSpeedMult * (1.0 + (randomHardness - 1.0) * 0.5));
        v.maxHp = 150 * this.virusHealthMult * randomHardness;
        v.hp = v.maxHp;
        this.viruses.push(v);
      } else {
        const v = new Virus(x, y, this.virusSpeedMult * (1.0 + (randomHardness - 1.0) * 0.5));
        v.maxHp = 100 * this.virusHealthMult * randomHardness;
        v.hp = v.maxHp;
        this.viruses.push(v);
      }
    }
    
    this.virusWarning = true;
    
    // Show alert overlay
    document.getElementById('threat-alert').classList.add('visible');
    setTimeout(() => {
      document.getElementById('threat-alert').classList.remove('visible');
      this.virusWarning = false;
    }, 4000);
  }

  dropFood(x, y) {
    // Limit quantity based on bandwidth upgrade
    const activePacketsCount = this.packets.filter(p => !p.collected && !p.onBottom).length;
    const maxFood = this.upgrades.foodCap === 1 ? 1 : 
                    this.upgrades.foodCap === 2 ? 2 : 
                    this.upgrades.foodCap === 3 ? 3 : 
                    this.upgrades.foodCap === 4 ? 5 : 10;
    
    if (activePacketsCount >= maxFood) return;

    if (this.credits >= 5) {
      this.credits -= 5;
      this.packets.push(new DataPacket(x, y, this.upgrades.foodVal));
      this.updateHUD();
      sfx.playFeed();
      
      // Spawn small click trail particles
      for (let i = 0; i < 4; i++) {
        this.particles.push(new Particle(x, y, '#39ff14'));
      }
    }
  }

  fireLaser(x, y) {
    sfx.playLaser();
    
    // Create impact sparks
    for (let i = 0; i < 8; i++) {
      this.particles.push(new Particle(x, y, '#ff003c', 'laser'));
    }

    // Laser damage calculation
    const dmg = this.upgrades.laser === 1 ? 10 :
                this.upgrades.laser === 2 ? 20 :
                this.upgrades.laser === 3 ? 40 :
                this.upgrades.laser === 4 ? 75 : 150;

    // Check hit collision with viruses (Increased hitbox radius from 30 to 50 for easier clicking)
    for (let i = this.viruses.length - 1; i >= 0; i--) {
      const v = this.viruses[i];
      const dist = Math.hypot(v.x - x, v.y - y);
      if (dist < 50) {
        const dead = v.takeDamage(dmg);
        if (dead) {
          sfx.playExplosion();
          // Massive explosion particles
          for (let p = 0; p < 25; p++) {
            this.particles.push(new Particle(v.x, v.y, '#ff003c', 'explosion'));
          }
          this.viruses.splice(i, 1);
        }
        break; // target hit one at a time
      }
    }
  }

  // -------------------------------------------------------------
  // EVENT HANDLERS
  // -------------------------------------------------------------

  initEventListeners() {
    // Start buttons
    document.getElementById('btn-start').addEventListener('click', () => this.startNewGame());
    document.getElementById('btn-restart').addEventListener('click', () => this.startNewGame());
    document.getElementById('btn-next').addEventListener('click', () => this.nextLevel());

    // Mute/Pause
    document.getElementById('btn-mute').addEventListener('click', () => {
      sfx.muted = !sfx.muted;
      document.getElementById('btn-mute').textContent = sfx.muted ? '🔇' : '🔊';
      sfx.init();
    });

    document.getElementById('btn-pause').addEventListener('click', () => {
      if (!this.isRunning) return;
      this.isPaused = !this.isPaused;
      document.getElementById('btn-pause').textContent = this.isPaused ? '▶' : '⏸';
    });

    // Canvas click interaction
    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.isRunning || this.isPaused) return;
      
      const rect = this.canvas.getBoundingClientRect();
      // map client mouse x,y to 1024x658 canvas size
      const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
      const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
      
      if (this.viruses.length > 0) {
        this.fireLaser(x, y);
      } else {
        this.dropFood(x, y);
      }
    });

    // Mouse tracking for credit attraction
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - rect.left) * (this.canvas.width / rect.width);
      this.mouseY = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    });

    // SHOP CLIICK HANDLERS
    document.getElementById('shop-guppy').addEventListener('click', () => this.buyShopItem('guppy'));
    document.getElementById('shop-miner').addEventListener('click', () => this.buyShopItem('miner'));
    document.getElementById('shop-food-val').addEventListener('click', () => this.buyShopItem('foodVal'));
    document.getElementById('shop-food-cap').addEventListener('click', () => this.buyShopItem('foodCap'));
    document.getElementById('shop-laser').addEventListener('click', () => this.buyShopItem('laser'));
    document.getElementById('shop-helper').addEventListener('click', () => this.buyShopItem('helper'));
    document.getElementById('shop-shield').addEventListener('click', () => this.buyShopItem('shield'));
    document.getElementById('shop-decryptor').addEventListener('click', () => this.buyShopItem('decryptor'));
  }

  buyShopItem(type) {
    if (!this.isRunning || this.isPaused) return;

    if (type === 'decryptor') {
      const currentPrice = this.decryptorPrices[this.decryptorCount];
      if (this.credits >= currentPrice) {
        this.credits -= currentPrice;
        this.decryptorCount++;
        sfx.playCoin();
        
        // Update dots on DOM
        document.getElementById(`dot-${this.decryptorCount}`).classList.add('active');
        
        if (this.decryptorCount >= 3) {
          // VICTORY!
          this.triggerVictory();
        }
      }
    } else {
      const price = this.prices[type];
      if (this.credits >= price) {
        
        if (type === 'guppy') {
          this.credits -= price;
          this.spawnFish(Math.random() * 800 + 100, Math.random() * 400 + 150);
          sfx.playGrow();
        } 
        else if (type === 'miner') {
          this.credits -= price;
          this.spawnTurtle(Math.random() * 800 + 100, Math.random() * 400 + 150);
          sfx.playGrow();
        }        else if (type === 'foodVal') {
          if (this.upgrades.foodVal < 3) {
            this.credits -= price;
            this.upgrades.foodVal++;
            this.prices.foodVal = this.upgrades.foodVal === 2 ? 500 : 0; // level 3 maxed price
          }
        } 
        else if (type === 'foodCap') {
          if (this.upgrades.foodCap < 5) {
            this.credits -= price;
            this.upgrades.foodCap++;
            // Escalating prices
            const capPrices = [0, 300, 600, 1000, 1500, 0];
            this.prices.foodCap = capPrices[this.upgrades.foodCap];
          }
        } 
        else if (type === 'laser') {
          if (this.upgrades.laser < 5) {
            this.credits -= price;
            this.upgrades.laser++;
            const laserPrices = [0, 1000, 2000, 5000, 10000, 0];
            this.prices.laser = laserPrices[this.upgrades.laser];
          }
        } 
        else if (type === 'helper') {
          if (!this.hasHelper) {
            this.credits -= price;
            this.hasHelper = true;
            this.helperDaemon = new HelperDaemon(512, 329);
            document.getElementById('status-helper').style.display = 'flex';
            sfx.playGrow();
          }
        } 
        else if (type === 'shield') {
          if (!this.hasShield) {
            this.credits -= price;
            this.hasShield = true;
            this.shieldDaemon = new ShieldDaemon(512, 329);
            document.getElementById('status-shield').style.display = 'flex';
            sfx.playGrow();
          }
        }

        this.updateHUD();
      }
    }
  }

  // -------------------------------------------------------------
  // HUD UPDATE LOGIC
  // -------------------------------------------------------------

  updateHUD() {
    document.getElementById('credit-amount').textContent = Math.floor(this.credits).toLocaleString();
    
    // Node / Level display text update
    const nodeNames = ["LOCAL_GRID", "SUBNET_NODE", "FIREWALL_CORE", "SECURE_DATABASE", "MAINFRAME_GATEWAY", "ROOT_SYSTEM"];
    const nodeName = nodeNames[Math.min(nodeNames.length - 1, this.level - 1)];
    const displayLevel = this.level.toString().padStart(2, '0');
    document.getElementById('level-display').textContent = `NODE: ${nodeName} // ${displayLevel}`;

    // Updates prices on UI
    document.getElementById('price-guppy').textContent = `$${this.prices.guppy.toLocaleString()}`;
    document.getElementById('price-miner').textContent = `$${this.prices.miner.toLocaleString()}`;
    
    // Food Val
    if (this.upgrades.foodVal >= 3) {
      document.getElementById('price-food-val').textContent = 'MAX';
      document.getElementById('shop-food-val').classList.add('active-upgrade');
    } else {
      document.getElementById('price-food-val').textContent = `$${this.prices.foodVal.toLocaleString()}`;
    }
    document.getElementById('lbl-food-val-lv').textContent = `Lvl ${this.upgrades.foodVal}`;

    // Food Cap
    if (this.upgrades.foodCap >= 5) {
      document.getElementById('price-food-cap').textContent = 'MAX';
      document.getElementById('shop-food-cap').classList.add('active-upgrade');
    } else {
      document.getElementById('price-food-cap').textContent = `$${this.prices.foodCap.toLocaleString()}`;
    }
    document.getElementById('lbl-food-cap-lv').textContent = `Lvl ${this.upgrades.foodCap}`;

    // Laser Weapon
    if (this.upgrades.laser >= 5) {
      document.getElementById('price-laser').textContent = 'MAX';
      document.getElementById('shop-laser').classList.add('active-upgrade');
    } else {
      document.getElementById('price-laser').textContent = `$${this.prices.laser.toLocaleString()}`;
    }
    document.getElementById('lbl-laser-lv').textContent = `Lvl ${this.upgrades.laser}`;

    // Daemons
    if (this.hasHelper) {
      document.getElementById('price-helper').textContent = 'ACTIVE';
      document.getElementById('shop-helper').classList.add('active-upgrade');
    } else {
      document.getElementById('price-helper').textContent = `$${this.prices.helper.toLocaleString()}`;
    }

    if (this.hasShield) {
      document.getElementById('price-shield').textContent = 'ACTIVE';
      document.getElementById('shop-shield').classList.add('active-upgrade');
    } else {
      document.getElementById('price-shield').textContent = `$${this.prices.shield.toLocaleString()}`;
    }

    // Decryptor Key Egg
    const decPrice = this.decryptorPrices[this.decryptorCount];
    if (this.decryptorCount >= 3) {
      document.getElementById('price-decryptor').textContent = 'CLEARED';
    } else {
      document.getElementById('price-decryptor').textContent = `$${decPrice.toLocaleString()}`;
    }

    // Check affordabilities and add disabled class if credits are insufficient
    this.toggleShopDisable('shop-guppy', this.prices.guppy);
    this.toggleShopDisable('shop-miner', this.prices.miner);
    this.toggleShopDisable('shop-food-val', this.prices.foodVal, this.upgrades.foodVal >= 3);
    this.toggleShopDisable('shop-food-cap', this.prices.foodCap, this.upgrades.foodCap >= 5);
    this.toggleShopDisable('shop-laser', this.prices.laser, this.upgrades.laser >= 5);
    this.toggleShopDisable('shop-helper', this.prices.helper, this.hasHelper);
    this.toggleShopDisable('shop-shield', this.prices.shield, this.hasShield);
    
    this.toggleShopDisable('shop-decryptor', decPrice, this.decryptorCount >= 3);
  }

  toggleShopDisable(id, price, conditionMax = false) {
    const el = document.getElementById(id);
    if (this.credits < price || conditionMax) {
      el.classList.add('disabled');
    } else {
      el.classList.remove('disabled');
    }
  }

  // -------------------------------------------------------------
  // GAME OVER / VICTORY OVERLAYS
  // -------------------------------------------------------------

  triggerGameOver() {
    this.isRunning = false;
    document.getElementById('gameover-screen').classList.remove('hidden');
    sfx.playSad();
  }

  triggerVictory() {
    this.isRunning = false;
    document.getElementById('victory-screen').classList.remove('hidden');
    sfx.playVictory();
  }

  // -------------------------------------------------------------
  // RUN TIME GAME LOOP
  // -------------------------------------------------------------

  gameLoop(time) {
    requestAnimationFrame((t) => this.gameLoop(t));

    if (!time) time = performance.now();
    const elapsed = time - this.lastTime;
    if (elapsed < this.fpsInterval) {
      return;
    }
    this.lastTime = time - (elapsed % this.fpsInterval);

    if (!this.isRunning || this.isPaused) {
      // Draw background still even when paused or screen overlay is showing
      this.ctx.fillStyle = '#06040d';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.drawLaserSight();
      return;
    }

    // Spawn timeline ticks
    this.virusTimer--;
    if (this.virusTimer <= 0) {
      this.spawnVirus();
      // Schedule next virus event (35 - 55 seconds depending on level)
      this.virusTimer = Math.max(900, 2100 + Math.random() * 1200 - (this.level * 200));
    }

    // 1. CLEAR & FILL BACKGROUND
    this.ctx.fillStyle = '#06040d';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw glowing scanlines / ambient underwater digital waves
    this.drawLaserSight();

    // 2. UPDATE & DRAW DATA PACKETS (FOOD)
    for (let i = this.packets.length - 1; i >= 0; i--) {
      const p = this.packets[i];
      p.update(this.canvas.height);
      p.draw(this.ctx);
      
      // Clean up degraded food on floor
      if (p.collected || p.life <= 0) {
        this.packets.splice(i, 1);
      }
    }

    // 3. UPDATE & DRAW CYBER FISH
    for (let i = this.fishList.length - 1; i >= 0; i--) {
      const fish = this.fishList[i];
      const alive = fish.update(this.canvas.width, this.canvas.height, this.packets, this.viruses, this.fishList, this.particles);
      
      if (!alive) {
        // Died of starvation: trigger small glitchy death burst
        for (let p = 0; p < 12; p++) {
          this.particles.push(new Particle(fish.x, fish.y, '#555555'));
        }
        this.fishList.splice(i, 1);
        sfx.playExplosion();
        continue;
      }
      
      // Check credit dropping
      if (fish.shouldDropCredit()) {
        const val = fish.getCreditValue();
        this.creditsList.push(new Credit(fish.x, fish.y + 10, val));
      }

      fish.draw(this.ctx);
    }

    // End game condition if all fish are dead and we can't afford more
    if (this.fishList.length === 0 && this.credits < this.prices.guppy && this.creditsList.length === 0) {
      this.triggerGameOver();
    }

    // 4. UPDATE & DRAW DESTRUCTIVE VIRUSES
    this.viruses.forEach(v => {
      v.update(this.canvas.width, this.canvas.height, this.fishList, this.hasShield, this.shieldDaemon, this.packets);
      v.draw(this.ctx);
    });

    // Update system compromise countdown timer
    if (this.viruses.length > 0) {
      this.threatTimer--;
      if (this.threatTimer <= 0) {
        this.triggerGameOver();
      }
    } else {
      this.threatTimer = 2100; // Reset to 35 seconds
    }

    // 5. UPDATE & DRAW FLOATING CREDITS
    for (let i = this.creditsList.length - 1; i >= 0; i--) {
      const credit = this.creditsList[i];
      credit.update(this.canvas.height, this.mouseX, this.mouseY);
      credit.draw(this.ctx);

      if (credit.collected) {
        this.credits += credit.value;
        sfx.playCoin();
        
        // Spawn cyan sparkles
        for (let p = 0; p < 8; p++) {
          this.particles.push(new Particle(credit.x, credit.y, credit.color, 'eat'));
        }
        this.creditsList.splice(i, 1);
        this.updateHUD();
      } else if (credit.life <= 0) {
        // decayed credit deletion
        this.creditsList.splice(i, 1);
      }
    }

    // 6. UPDATE & DRAW DAEMON PETS
    if (this.hasHelper && this.helperDaemon) {
      this.helperDaemon.update(this.creditsList);
      this.helperDaemon.draw(this.ctx);
    }

    if (this.hasShield && this.shieldDaemon) {
      const shieldIsActive = this.shieldDaemon.activeBarrier;
      // sync HUD elements
      const shieldHud = document.getElementById('status-shield');
      if (shieldIsActive) {
        shieldHud.innerHTML = `<span class="daemon-icon" style="color: var(--neon-cyan); text-shadow: var(--cyan-glow);">🛡️</span> Shield: active`;
      } else {
        const coolSecs = Math.ceil(this.shieldDaemon.barrierCooldown / 60);
        shieldHud.innerHTML = `<span class="daemon-icon" style="color: #ff003c; text-shadow: var(--red-glow); animation: none;">🛡️</span> Reboot: ${coolSecs}s`;
      }
      
      this.shieldDaemon.update(this.viruses, this.fishList);
      this.shieldDaemon.draw(this.ctx);
    }

    // 7. UPDATE & DRAW SPARK PARTICLES
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.update();
      p.draw(this.ctx);
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // Softly increase credits incrementally if we have no guppies at all (failsafe to avoid stuck state if player has some money but not enough to buy guppy)
    // Actually, check if player has less than $100 and no fish, but has some money. They are dead unless they wait or sell.
    // In original game it's game over, which our checks cover.
  }

  // Draw cyber sights if viruses are on screen
  drawLaserSight() {
    if (this.viruses.length > 0) {
      this.ctx.save();
      
      // Draw grid reticle on mouse cursor if it is inside canvas bounds
      if (this.mouseX > 0 && this.mouseY > 0) {
        this.ctx.strokeStyle = 'rgba(255, 0, 60, 0.4)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        // horizontal line
        this.ctx.moveTo(this.mouseX - 20, this.mouseY);
        this.ctx.lineTo(this.mouseX + 20, this.mouseY);
        // vertical line
        this.ctx.moveTo(this.mouseX, this.mouseY - 20);
        this.ctx.lineTo(this.mouseX, this.mouseY + 20);
        this.ctx.stroke();
        
        // circle reticle
        this.ctx.beginPath();
        this.ctx.arc(this.mouseX, this.mouseY, 12, 0, Math.PI * 2);
        this.ctx.stroke();
      }
      
      // warning text in corner
      this.ctx.fillStyle = '#ff003c';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = '#ff003c';
      this.ctx.font = "bold 11px 'Orbitron'";
      this.ctx.textAlign = 'left';
      this.ctx.fillText("WEAPONS CALIBRATED // ACTIVE RETICLE", 20, 30);
      
      // Draw Critical intrusion timer banner
      const timeLeft = Math.max(0, this.threatTimer / 60).toFixed(1);
      this.ctx.fillStyle = '#ff003c';
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = '#ff003c';
      this.ctx.font = "bold 16px 'Orbitron'";
      this.ctx.textAlign = 'center';
      
      // Make it blink fast when time is short (e.g. less than 10 seconds)
      const isShort = (this.threatTimer < 600);
      const isBlinking = isShort && (Math.floor(Date.now() / 150) % 2 === 0);
      
      if (!isBlinking) {
        this.ctx.fillText(`⚠️ SYSTEM COMPROMISE IN: ${timeLeft}s ⚠️`, 512, 35);
      }
      
      this.ctx.restore();
    }
  }
}

// Instantiate game on page load
window.addEventListener('load', () => {
  new CyberGame();
});
