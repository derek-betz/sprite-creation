const manifest = {
  id: "mini-derek",
  displayName: "Mini Derek",
  description:
    "A compact muscular chibi version of Derek with dark wavy hair, mustache, goatee, and a confident friendly expression.",
  category: "character",
  status: "approved",
  format: "spritesheet",
  spritesheet: {
    path: "assets/spritesheet.webp",
    mimeType: "image/webp",
    width: 1536,
    height: 1872,
    columns: 8,
    rows: 9,
    cellWidth: 192,
    cellHeight: 208
  },
  animations: {
    idle: {
      row: 0,
      frames: 6,
      fps: 6,
      loop: true,
      purpose: "Neutral breathing and blinking loop."
    },
    "running-right": {
      row: 1,
      frames: 8,
      fps: 10,
      loop: true,
      purpose: "Rightward locomotion loop."
    },
    "running-left": {
      row: 2,
      frames: 8,
      fps: 10,
      loop: true,
      purpose: "Leftward locomotion loop."
    },
    waving: {
      row: 3,
      frames: 4,
      fps: 6,
      loop: true,
      purpose: "Friendly greeting gesture."
    },
    jumping: {
      row: 4,
      frames: 5,
      fps: 8,
      loop: true,
      purpose: "Small anticipation, lift, peak, descent, and settle."
    },
    failed: {
      row: 5,
      frames: 8,
      fps: 8,
      loop: true,
      purpose: "Sad or deflated reaction."
    },
    waiting: {
      row: 6,
      frames: 6,
      fps: 5,
      loop: true,
      purpose: "Patient waiting loop."
    },
    running: {
      row: 7,
      frames: 6,
      fps: 10,
      loop: true,
      purpose: "Generic in-place running loop."
    },
    review: {
      row: 8,
      frames: 6,
      fps: 6,
      loop: true,
      purpose: "Focused review or inspection loop."
    }
  }
};

export const miniDerekManifest = Object.freeze(manifest);
export const miniDerekStates = Object.freeze(Object.keys(manifest.animations));

export function getMiniDerekSpritesheetUrl() {
  return new URL("./assets/spritesheet.webp", import.meta.url).href;
}

export function createMiniDerekElement(target, options = {}) {
  return new MiniDerekAnimator(target, options);
}

export class MiniDerekAnimator {
  constructor(target, options = {}) {
    if (!(target instanceof HTMLElement)) {
      throw new TypeError("MiniDerekAnimator target must be an HTMLElement.");
    }

    this.target = target;
    this.manifest = options.manifest ?? manifest;
    this.imageUrl = options.imageUrl ?? getMiniDerekSpritesheetUrl();
    this.state = options.state ?? "idle";
    this.scale = options.scale ?? 1;
    this.frame = 0;
    this.elapsed = 0;
    this.lastTime = 0;
    this.rafId = 0;

    this.element = document.createElement("div");
    this.element.className = options.className ?? "mini-derek-sprite";
    this.element.setAttribute("role", options.role ?? "img");
    this.element.setAttribute("aria-label", options.label ?? this.manifest.displayName);
    this.target.appendChild(this.element);

    this.applyBaseStyles();
    this.setState(this.state, { restart: true });

    if (options.autoStart !== false) {
      this.start();
    }
  }

  setState(state, options = {}) {
    if (!this.manifest.animations[state]) {
      throw new Error(`Unknown Mini Derek animation state: ${state}`);
    }

    this.state = state;
    if (options.restart !== false) {
      this.frame = 0;
      this.elapsed = 0;
    }
    this.renderFrame();
  }

  setScale(scale) {
    if (!Number.isFinite(scale) || scale <= 0) {
      throw new Error("Mini Derek scale must be a positive number.");
    }

    this.scale = scale;
    this.applyBaseStyles();
    this.renderFrame();
  }

  start() {
    if (this.rafId) {
      return;
    }

    this.lastTime = performance.now();
    const tick = (time) => {
      const delta = time - this.lastTime;
      this.lastTime = time;
      this.advance(delta);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (!this.rafId) {
      return;
    }

    cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }

  destroy() {
    this.stop();
    this.element.remove();
  }

  advance(deltaMs) {
    const animation = this.manifest.animations[this.state];
    const frameMs = 1000 / animation.fps;
    this.elapsed += deltaMs;

    while (this.elapsed >= frameMs) {
      this.elapsed -= frameMs;
      this.frame = (this.frame + 1) % animation.frames;
    }

    this.renderFrame();
  }

  applyBaseStyles() {
    const { cellWidth, cellHeight, width, height } = this.manifest.spritesheet;
    const scaledWidth = cellWidth * this.scale;
    const scaledHeight = cellHeight * this.scale;

    Object.assign(this.element.style, {
      width: `${scaledWidth}px`,
      height: `${scaledHeight}px`,
      backgroundImage: `url("${this.imageUrl}")`,
      backgroundRepeat: "no-repeat",
      backgroundSize: `${width * this.scale}px ${height * this.scale}px`,
      display: "inline-block",
      imageRendering: "pixelated",
      overflow: "hidden"
    });
  }

  renderFrame() {
    const animation = this.manifest.animations[this.state];
    const { cellWidth, cellHeight } = this.manifest.spritesheet;
    const x = this.frame * cellWidth * this.scale;
    const y = animation.row * cellHeight * this.scale;
    this.element.style.backgroundPosition = `-${x}px -${y}px`;
  }
}
