export function checkCollision(a, b) {
    return (
        a.position.x < b.position.x + b.width &&
        a.position.x + a.width > b.position.x &&
        a.position.y < b.position.y + b.height &&
        a.position.y + a.height > b.position.y
    )
}

export function checkBulletEnemyCollisions(bullets, enemies) {
    let score = 0
    const destroyedEnemies = []

    bullets.forEach((bullet) => {
        if (!bullet.active) return

        enemies.forEach((enemy) => {
            if (!enemy.active) return

            if (checkCollision(bullet, enemy)) {
                bullet.active = false
                enemy.active = false
                score += 100
                destroyedEnemies.push({
                    x: enemy.position.x,
                    y: enemy.position.y,
                    width: enemy.width,
                    height: enemy.height,
                })
            }
        })
    })

    return { score, destroyedEnemies }
}

export function checkEnemyBulletPlayerCollision(enemyBullets, player) {
    return enemyBullets.some((bullet) => {
        if (!bullet.active) return false
        if (checkCollision(bullet, player)) {
            bullet.active = false
            return true
        }
        return false
    })
}

export function checkEnemyPlayerCollision(enemies, player) {
    return enemies.some((enemy) => {
        if (!enemy.active) return false
        return checkCollision(enemy, player)
    })
}
