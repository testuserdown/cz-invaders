export class AudioManager {
    constructor() {
        this.audioContext = null
        this.masterGain = null

        if (typeof window !== "undefined") {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
            this.masterGain = this.audioContext.createGain()
            this.masterGain.gain.value = 0.3
            this.masterGain.connect(this.audioContext.destination)
        }
    }

    playShoot() {
        if (!this.audioContext || !this.masterGain) return

        const oscillator = this.audioContext.createOscillator()
        const gainNode = this.audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(this.masterGain)

        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.1)

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1)

        oscillator.start(this.audioContext.currentTime)
        oscillator.stop(this.audioContext.currentTime + 0.1)
    }

    playExplosion() {
        if (!this.audioContext || !this.masterGain) return

        const oscillator = this.audioContext.createOscillator()
        const gainNode = this.audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(this.masterGain)

        oscillator.type = "sawtooth"
        oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.3)

        gainNode.gain.setValueAtTime(0.5, this.audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3)

        oscillator.start(this.audioContext.currentTime)
        oscillator.stop(this.audioContext.currentTime + 0.3)
    }

    playHit() {
        if (!this.audioContext || !this.masterGain) return

        const oscillator = this.audioContext.createOscillator()
        const gainNode = this.audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(this.masterGain)

        oscillator.type = "square"
        oscillator.frequency.setValueAtTime(100, this.audioContext.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.2)

        gainNode.gain.setValueAtTime(0.4, this.audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2)

        oscillator.start(this.audioContext.currentTime)
        oscillator.stop(this.audioContext.currentTime + 0.2)
    }

    playGameOver() {
        if (!this.audioContext || !this.masterGain) return

        const oscillator = this.audioContext.createOscillator()
        const gainNode = this.audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(this.masterGain)

        oscillator.type = "sine"
        oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(220, this.audioContext.currentTime + 0.5)

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5)

        oscillator.start(this.audioContext.currentTime)
        oscillator.stop(this.audioContext.currentTime + 0.5)
    }
}
