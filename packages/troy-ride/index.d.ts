export type TroyRideState =
  | "idle"
  | "running-right"
  | "running-left"
  | "waving"
  | "jumping"
  | "failed"
  | "waiting"
  | "running"
  | "review";

export interface TroyRideAnimation {
  row: number;
  frames: number;
  fps: number;
  loop: boolean;
  purpose: string;
}

export interface TroyRideManifest {
  id: "troy-ride";
  displayName: "Troy Ride";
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
  animations: Record<TroyRideState, TroyRideAnimation>;
}

export interface TroyRideAnimatorOptions {
  state?: TroyRideState;
  scale?: number;
  imageUrl?: string;
  manifest?: TroyRideManifest;
  autoStart?: boolean;
  className?: string;
  role?: string;
  label?: string;
}

export declare const troyRideManifest: TroyRideManifest;
export declare const troyRideStates: readonly TroyRideState[];

export declare function getTroyRideSpritesheetUrl(): string;
export declare function createTroyRideElement(
  target: HTMLElement,
  options?: TroyRideAnimatorOptions
): TroyRideAnimator;

export declare class TroyRideAnimator {
  constructor(target: HTMLElement, options?: TroyRideAnimatorOptions);
  readonly target: HTMLElement;
  readonly element: HTMLDivElement;
  readonly manifest: TroyRideManifest;
  imageUrl: string;
  state: TroyRideState;
  scale: number;
  setState(state: TroyRideState, options?: { restart?: boolean }): void;
  setScale(scale: number): void;
  start(): void;
  stop(): void;
  destroy(): void;
}
