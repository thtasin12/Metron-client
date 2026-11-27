"use client"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark"

interface ThemeContextValue {
    theme: Theme
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: "dark",
    toggleTheme: () => {}
})

export const ThemeProvider = ({
    children
}: {
    children: React.ReactNode
}) => {
    const [theme, setTheme] = useState<Theme>("dark")

    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem("metron.theme") as Theme | null

        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches

        const initial: Theme = stored ?? (prefersLight ? "light" : "dark")

        setTheme(initial)

        document.documentElement.classList.toggle("dark", initial === "dark")

        setMounted(true)
    }, [])

    const toggleTheme = () => {
        setTheme((prev) => {
            const next: Theme = prev === "dark" ? "light" : "dark"

            localStorage.setItem("metron.theme", next)
            document.documentElement.classList.toggle("light", next === "light")
            return next
        })
    }

    if (!mounted){
        return <>
        {children}
        </>
    }

    return (
        <ThemeContext.Provider
        value={{theme, toggleTheme}}
        >
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    return useContext(ThemeContext)
}