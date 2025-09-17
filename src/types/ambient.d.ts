declare module 'canvas-confetti' {
  interface Options {
    particleCount?: number
    spread?: number
    origin?: { x?: number; y?: number }
    angle?: number
    startVelocity?: number
    gravity?: number
    ticks?: number
  }
  export default function confetti(opts?: Options): void
}
