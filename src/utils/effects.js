export function createExplosion(x, y, color) {
    const particles = []
    const particleCount = 15

    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount
        const speed = 2 + Math.random() * 3

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            maxLife: 1,
            color,
            size: 3 + Math.random() * 3,
        })
    }

    return particles
}

export function updateParticles(particles) {
    particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.1
        particle.life -= 0.02
    })
}

export function drawParticles(ctx, particles) {
    particles.forEach((particle) => {
        if (particle.life > 0) {
            ctx.save()
            ctx.globalAlpha = particle.life
            ctx.shadowBlur = 10
            ctx.shadowColor = particle.color
            ctx.fillStyle = particle.color
            ctx.fillRect(particle.x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size)
            ctx.restore()
        }
    })
}
