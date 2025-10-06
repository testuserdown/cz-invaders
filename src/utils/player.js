import hero from "../assets/hero.png"

let heroImage = null
if (typeof window !== "undefined") {
    heroImage = new Image()
    heroImage.src = hero
}

export function createPlayer(canvasWidth, canvasHeight) {
    return {
        position: {
            x: canvasWidth / 2 - 20,
            y: canvasHeight - 80,
        },
        width: 30,
        height: 40,
        speed: 5,
        color: "#00ffff",
    }
}

export function updatePlayer(player, keys, canvasWidth) {
    if (keys.left && player.position.x > 0) {
        player.position.x -= player.speed
    }
    if (keys.right && player.position.x < canvasWidth - player.width) {
        player.position.x += player.speed
    }
}

export function drawPlayer(ctx, player) {
    const { x, y } = player.position
    const w = player.width * 2
    const h = player.height * 2

    if (heroImage && heroImage.complete) {
        ctx.shadowBlur = 20
        ctx.shadowColor = "#00ffff"
        ctx.fillStyle = "rgba(0, 255, 255, 0.3)"
        ctx.fillRect(x - w * 0.25, y + h, w * 1.5, 4)

        ctx.drawImage(heroImage, x - w * 0.25, y - h * 0.5, w * 1.5, h * 1.5)

        ctx.shadowBlur = 0
    } else {
        // Body (dark shirt)
        ctx.fillStyle = "#2a2a4a"
        ctx.fillRect(x + w * 0.2, y + h * 0.35, w * 0.6, h * 0.45)

        // Arms
        ctx.fillStyle = "#ffd4a3"
        ctx.fillRect(x + w * 0.1, y + h * 0.4, w * 0.15, h * 0.3)
        ctx.fillRect(x + w * 0.75, y + h * 0.4, w * 0.15, h * 0.3)

        // Head (beige)
        ctx.fillStyle = "#ffd4a3"
        ctx.fillRect(x + w * 0.25, y + h * 0.15, w * 0.5, h * 0.3)

        // Hair (dark)
        ctx.fillStyle = "#3a2a1a"
        ctx.fillRect(x + w * 0.25, y + h * 0.1, w * 0.5, h * 0.15)

        // Hat (yellow)
        ctx.fillStyle = "#ffdd00"
        ctx.fillRect(x + w * 0.2, y + h * 0.05, w * 0.6, h * 0.12)
        ctx.fillRect(x + w * 0.3, y, w * 0.4, h * 0.08)

        // Glasses (white frames with cyan lenses)
        ctx.fillStyle = "#ffffff"
        ctx.fillRect(x + w * 0.3, y + h * 0.22, w * 0.15, h * 0.12)
        ctx.fillRect(x + w * 0.55, y + h * 0.22, w * 0.15, h * 0.12)

        // Cyan lenses
        ctx.fillStyle = "#00ffff"
        ctx.fillRect(x + w * 0.32, y + h * 0.24, w * 0.11, h * 0.08)
        ctx.fillRect(x + w * 0.57, y + h * 0.24, w * 0.11, h * 0.08)

        // Legs
        ctx.fillStyle = "#1a1a3a"
        ctx.fillRect(x + w * 0.25, y + h * 0.8, w * 0.2, h * 0.2)
        ctx.fillRect(x + w * 0.55, y + h * 0.8, w * 0.2, h * 0.2)

        // Gun (cyan laser gun)
        ctx.fillStyle = "#00ffff"
        ctx.fillRect(x + w * 0.7, y + h * 0.45, w * 0.25, h * 0.15)
        ctx.fillStyle = "#0088ff"
        ctx.fillRect(x + w * 0.85, y + h * 0.35, w * 0.1, h * 0.15)

        // Cyan glow under player
        ctx.shadowBlur = 20
        ctx.shadowColor = "#00ffff"
        ctx.fillStyle = "rgba(0, 255, 255, 0.3)"
        ctx.fillRect(x, y + h, w, 4)
        ctx.shadowBlur = 0
    }
}

export function createBullet(player) {
    return {
        position: {
            x: player.position.x + player.width / 2 - 2,
            y: player.position.y,
        },
        width: 4,
        height: 15,
        speed: 8,
        active: true,
        color: "#ffff00",
    }
}

export function updateBullets(bullets) {
    bullets.forEach((bullet) => {
        if (bullet.active) {
            bullet.position.y -= bullet.speed
            if (bullet.position.y < -bullet.height) {
                bullet.active = false
            }
        }
    })
}

export function drawBullets(ctx, bullets) {
    bullets.forEach((bullet) => {
        if (bullet.active) {
            ctx.shadowBlur = 15
            ctx.shadowColor = "#00ffff"

            ctx.fillStyle = "#00ffff"
            ctx.fillRect(bullet.position.x - 1, bullet.position.y, bullet.width + 2, bullet.height)

            ctx.fillStyle = "#ffffff"
            ctx.fillRect(bullet.position.x, bullet.position.y, bullet.width, bullet.height)

            ctx.shadowBlur = 0
        }
    })
}
