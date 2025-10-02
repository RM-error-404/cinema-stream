
// Global type definitions for video streaming libraries

declare global {
  interface Window {
    Hls: typeof import('hls.js').default
    dashjs: any
  }
}

// HLS.js types
declare module 'hls.js' {
  export default class Hls {
    static isSupported(): boolean
    constructor(config?: any)
    loadSource(url: string): void
    attachMedia(video: HTMLVideoElement): void
    destroy(): void
    on(event: string, callback: Function): void
  }
}

// Dash.js types
declare module 'dashjs' {
  export interface DashJSMediaPlayer {
    create(): DashJSMediaPlayer
    initialize(video: HTMLVideoElement, url: string, autoplay: boolean): void
    destroy(): void
  }
  
  export function MediaPlayer(): DashJSMediaPlayer
}

export {}
