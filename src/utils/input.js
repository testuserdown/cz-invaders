export function setupInputHandlers() {
    const keys = {
        left: false,
        right: false,
        space: false,
    }

    const handleKeyDown = (e) => {
        if (e.key === "ArrowLeft") keys.left = true
        if (e.key === "ArrowRight") keys.right = true
        if (e.key === " " || e.key === "Spacebar") {
            keys.space = true
            e.preventDefault()
        }
    }

    const handleKeyUp = (e) => {
        if (e.key === "ArrowLeft") keys.left = false
        if (e.key === "ArrowRight") keys.right = false
        if (e.key === " " || e.key === "Spacebar") keys.space = false
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return keys
}

export function cleanupInputHandlers() {
    window.removeEventListener("keydown", () => { })
    window.removeEventListener("keyup", () => { })
}
