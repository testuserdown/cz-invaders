import enemy from "../assets/enemy.png"

let enemyImage = null
if (typeof window !== "undefined") {
    enemyImage = new Image()
    enemyImage.src = enemy
}

export function createEnemies(canvasWidth) {
    const enemies = []
    const rows = 4
    const cols = 8
    const enemyWidth = 30
    const enemyHeight = 30
    const spacingX = 70
    const spacingY = 60
    const totalWidth = cols * spacingX - spacingX + enemyWidth
    const startX = (canvasWidth - totalWidth) / 2
    const startY = 60

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const gridX = startX + col * spacingX
            const gridY = startY + row * spacingY

            enemies.push({
                position: {
                    x: gridX,
                    y: gridY,
                },
                width: enemyWidth,
                height: enemyHeight,
                speed: 1,
                color: "#00ffff",
                active: true,
                shootTimer: Math.random() * 3000,
                movementState: "idle",
                attackStartTime: 0,
                originalX: gridX,
                originalY: gridY,
                gridX,
                gridY,
            })
        }
    }

    return enemies
}

let gameStartTime = 0
let lastAttackTime = 0
const INITIAL_WAIT_TIME = 10000
const ATTACK_INTERVAL = 5000

export function updateEnemies(enemies, timestamp, canvasWidth, canvasHeight, enemyBullets, playerPosition) {
    const activeEnemies = enemies.filter((e) => e.active)
    if (activeEnemies.length === 0) return

    if (gameStartTime === 0) {
        gameStartTime = timestamp
        lastAttackTime = timestamp
    }

    const timeSinceStart = timestamp - gameStartTime

    if (timeSinceStart > INITIAL_WAIT_TIME && timestamp - lastAttackTime > ATTACK_INTERVAL) {
        const idleEnemies = activeEnemies.filter((e) => e.movementState === "idle")
        if (idleEnemies.length > 0) {
            const randomEnemy = idleEnemies[Math.floor(Math.random() * idleEnemies.length)]
            randomEnemy.movementState = "attacking"
            randomEnemy.attackStartTime = timestamp
            lastAttackTime = timestamp
        }
    }

    activeEnemies.forEach((enemy) => {
        if (enemy.movementState === "idle") {
            enemy.position.x = enemy.originalX + Math.sin(timestamp / 1000) * 5
            enemy.position.y = enemy.originalY
        } else if (enemy.movementState === "attacking") {
            const dx = playerPosition.x - enemy.position.x
            const dy = playerPosition.y - enemy.position.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance > 5) {
                const speed = 2.5
                enemy.position.x += (dx / distance) * speed
                enemy.position.y += (dy / distance) * speed
            } else {
                enemy.movementState = "returning"
            }

            if (timestamp - enemy.attackStartTime > 10000) {
                enemy.movementState = "returning"
            }
        } else if (enemy.movementState === "returning") {
            const dx = enemy.originalX - enemy.position.x
            const dy = enemy.originalY - enemy.position.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance > 2) {
                const speed = 2
                enemy.position.x += (dx / distance) * speed
                enemy.position.y += (dy / distance) * speed
            } else {
                enemy.position.x = enemy.originalX
                enemy.position.y = enemy.originalY
                enemy.movementState = "idle"
            }
        }

        if (enemy.position.x < 0) enemy.position.x = 0
        if (enemy.position.x > canvasWidth - enemy.width) enemy.position.x = canvasWidth - enemy.width

        enemy.shootTimer -= 16
        if (enemy.shootTimer <= 0 && Math.random() < 0.01) {
            enemyBullets.push(createEnemyBullet(enemy))
            enemy.shootTimer = 2000 + Math.random() * 3000
        }
    })
}

export function resetEnemyWaveTimer() {
    gameStartTime = 0
    lastAttackTime = 0
}

export function drawEnemies(ctx, enemies) {
    enemies.forEach((enemy) => {
        if (enemy.active && enemyImage && enemyImage.complete) {
            const { x, y } = enemy.position
            const w = enemy.width
            const h = enemy.height

            ctx.shadowBlur = 5
            ctx.shadowColor = "#fff"
            ctx.drawImage(enemyImage, x, y, w, h)
            ctx.shadowBlur = 0
        }
    })
}

export function createEnemyBullet(enemy) {
    return {
        position: {
            x: enemy.position.x + enemy.width / 2 - 2,
            y: enemy.position.y + enemy.height,
        },
        width: 4,
        height: 12,
        speed: 4,
        active: true,
        color: "#ff00ff",
    }
}

export function updateEnemyBullets(bullets, canvasHeight) {
    bullets.forEach((bullet) => {
        if (bullet.active) {
            bullet.position.y += bullet.speed
            if (bullet.position.y > canvasHeight) {
                bullet.active = false
            }
        }
    })
}

export function drawEnemyBullets(ctx, bullets) {
    bullets.forEach((bullet) => {
        if (bullet.active) {
            ctx.shadowBlur = 12
            ctx.shadowColor = "#ff00ff"

            ctx.fillStyle = "#ff00ff"
            ctx.fillRect(bullet.position.x - 1, bullet.position.y, bullet.width + 2, bullet.height)

            ctx.fillStyle = "#ff88ff"
            ctx.fillRect(bullet.position.x, bullet.position.y, bullet.width, bullet.height)

            ctx.shadowBlur = 0
        }
    })
}
