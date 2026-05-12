export type MiniDerekState =
  | "idle"
  | "running-right"
  | "running-left"
  | "waving"
  | "jumping"
  | "failed"
  | "waiting"
  | "running"
  | "review";

export interface MiniDerekAnimation {
  row: number;
  frames: number;
  fps: number;
  loop: boolean;
  purpose: string;
}

export interface MiniDerekManifest {
  id: "mini-derek";
  displayName: "Mini Derek";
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
  animations: Record<MiniDerekState, MiniDerekAnimation>;
}

export interface MiniDerekAnimatorOptions {
  state?: MiniDerekState;
  scale?: number;
  imageUrl?: string;
  manifest?: MiniDerekManifest;
  autoStart?: boolean;
  className?: string;
  role?: string;
  label?: string;
}

export declare const miniDerekManifest: MiniDerekManifest;
export declare const miniDerekStates: readonly MiniDerekState[];

export declare function getMiniDerekSpritesheetUrl(): string;
export declare function createMiniDerekElement(
  target: HTMLElement,
  options?: MiniDerekAnimatorOptions
): MiniDerekAnimator;

export declare class MiniDerekAnimator {
  constructor(target: HTMLElement, options?: MiniDerekAnimatorOptions);
  readonly target: HTMLElement;
  readonly element: HTMLDivElement;
  readonly manifest: MiniDerekManifest;
  imageUrl: string;
  state: MiniDerekState;
  scale: number;
  setState(state: MiniDerekState, options?: { restart?: boolean }): void;
  setScale(scale: number): void;
  start(): void;
  stop(): void;
  destroy(): void;
}
