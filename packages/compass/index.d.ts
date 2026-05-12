export type CompassState =
  | "idle"
  | "running-right"
  | "running-left"
  | "waving"
  | "jumping"
  | "failed"
  | "waiting"
  | "running"
  | "review";

export interface CompassAnimation {
  row: number;
  frames: number;
  fps: number;
  loop: boolean;
  purpose: string;
}

export interface CompassManifest {
  id: "compass";
  displayName: "Compass";
  description: string;
  category: "character";
  status: "approved";
  format: "spritesheet";
  spritesheet: {
    path: string;
    mimeType: "image/webp";
    width: 1536;
    height: 1872;
    columns: 8;
    rows: 9;
    cellWidth: 192;
    cellHeight: 208;
  };
  animations: Record<CompassState, CompassAnimation>;
}

export interface CompassAnimatorOptions {
  state?: CompassState;
  scale?: number;
  imageUrl?: string;
  manifest?: CompassManifest;
  autoStart?: boolean;
  className?: string;
  role?: string;
  label?: string;
}

export declare const compassManifest: CompassManifest;
export declare const compassStates: readonly CompassState[];

export declare function getCompassSpritesheetUrl(): string;
export declare function createCompassElement(
  target: HTMLElement,
  options?: CompassAnimatorOptions
): CompassAnimator;

export declare class CompassAnimator {
  constructor(target: HTMLElement, options?: CompassAnimatorOptions);
  readonly target: HTMLElement;
  readonly element: HTMLDivElement;
  readonly manifest: CompassManifest;
  imageUrl: string;
  state: CompassState;
  scale: number;
  setState(state: CompassState, options?: { restart?: boolean }): void;
  setScale(scale: number): void;
  start(): void;
  stop(): void;
  destroy(): void;
}
