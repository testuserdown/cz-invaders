"use client"

import { useEffect, useRef } from "react"
import { setupInputHandlers } from "../utils/input"
import { createPlayer, updatePlayer, drawPlayer, createBullet, updateBullets, drawBullets } from "../utils/player"
import {
    createEnemies,
    updateEnemies,
    drawEnemies,
    updateEnemyBullets,
    drawEnemyBullets,
    resetEnemyWaveTimer,
} from "../utils/enemy"
import {
    checkBulletEnemyCollisions,
    checkEnemyBulletPlayerCollision,
    checkEnemyPlayerCollision,
} from "../utils/collision"
import { AudioManager } from "../utils/audio"
import { createExplosion, updateParticles, drawParticles } from "../utils/effects"
import bg from "../assets/bg.png"

let bgImage = null
if (typeof window !== "undefined") {
    bgImage = new Image()
    bgImage.src = bg
}

export function useGameLoop(canvasRef, callbacks) {
    const callbacksRef = useRef(callbacks)

    useEffect(() => {
        callbacksRef.current = callbacks
    }, [callbacks])

    const gameStateRef = useRef({
        score: 0,
        lives: 3,
        isRunning: true,
    })

    const animationFrameRef = useRef()
    const playerRef = useRef(null)
    const bulletsRef = useRef([])
    const enemiesRef = useRef([])
    const enemyBulletsRef = useRef([])
    const particlesRef = useRef([])
    const keysRef = useRef(null)
    const lastShotTimeRef = useRef(0)
    const invincibilityTimerRef = useRef(0)
    const audioManagerRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        playerRef.current = createPlayer(canvas.width, canvas.height)

        enemiesRef.current = createEnemies(canvas.width)
        keysRef.current = setupInputHandlers()
        audioManagerRef.current = new AudioManager()

        const gameLoop = (timestamp) => {
            if (!gameStateRef.current.isRunning) return

            const player = playerRef.current
            const bullets = bulletsRef.current
            const enemies = enemiesRef.current
            const enemyBullets = enemyBulletsRef.current
            const particles = particlesRef.current
            const keys = keysRef.current
            const audio = audioManagerRef.current

            if (!player || !keys) return

            if (bgImage && bgImage.complete) {
                ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height)
            } else {
                ctx.fillStyle = "#0a0520"
                ctx.fillRect(0, 0, canvas.width, canvas.height)
            }

            updatePlayer(player, keys, canvas.width)

            if (keys.space && timestamp - lastShotTimeRef.current > 250) {
                bullets.push(createBullet(player))
                lastShotTimeRef.current = timestamp
                audio?.playShoot()
            }

            updateBullets(bullets)

            updateEnemies(enemies, timestamp, canvas.width, canvas.height, enemyBullets, player.position)
            updateEnemyBullets(enemyBullets, canvas.height)

            const collisionResult = checkBulletEnemyCollisions(bullets, enemies)

            if (collisionResult.score > 0) {
                gameStateRef.current.score += collisionResult.score
                callbacksRef.current.onScoreChange(gameStateRef.current.score)

                collisionResult.destroyedEnemies.forEach((enemy) => {
                    particles.push(...createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, "#00ffff"))
                    audio?.playExplosion()
                })
            }

            if (invincibilityTimerRef.current <= 0) {
                const playerHit =
                    checkEnemyBulletPlayerCollision(enemyBullets, player) || checkEnemyPlayerCollision(enemies, player)

                if (playerHit) {
                    gameStateRef.current.lives -= 1
                    callbacksRef.current.onLivesChange(gameStateRef.current.lives)
                    invincibilityTimerRef.current = 2000
                    audio?.playHit()

                    particles.push(
                        ...createExplosion(player.position.x + player.width / 2, player.position.y + player.height / 2, "#ffff00"),
                    )

                    if (gameStateRef.current.lives <= 0) {
                        gameStateRef.current.isRunning = false
                        audio?.playGameOver()
                        callbacksRef.current.onGameOver()
                        return
                    }
                }
            } else {
                invincibilityTimerRef.current -= 16
            }

            enemiesRef.current = enemies.filter((e) => e.active)

            const activeEnemies = enemies.filter((e) => e.active)
            if (activeEnemies.length === 0) {
                resetEnemyWaveTimer()
                enemiesRef.current = createEnemies(canvas.width)
            }

            updateParticles(particles)
            particlesRef.current = particles.filter((p) => p.life > 0)

            bulletsRef.current = bullets.filter((b) => b.active)
            enemyBulletsRef.current = enemyBullets.filter((b) => b.active)

            drawEnemies(ctx, enemies)

            if (invincibilityTimerRef.current <= 0 || Math.floor(timestamp / 100) % 2 === 0) {
                drawPlayer(ctx, player)
            }

            drawBullets(ctx, bullets)
            drawEnemyBullets(ctx, enemyBullets)
            drawParticles(ctx, particles)

            animationFrameRef.current = requestAnimationFrame(gameLoop)
        }

        animationFrameRef.current = requestAnimationFrame(gameLoop)

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [canvasRef])

    return { gameState: gameStateRef.current }
}
