"use client"

import * as React from "react"

const MOBILE_BREAKPOINT = 1024

const subscribeResize = (callback: () => void) => {
    window.addEventListener("resize", callback)
    return () => window.removeEventListener("resize", callback)
}

const getIsMobile = () => window.innerWidth < MOBILE_BREAKPOINT
const getServerIsMobile = () => false

export function useSidebar() {
    const isMobile = React.useSyncExternalStore(subscribeResize, getIsMobile, getServerIsMobile)
    const [desktopOpen, setDesktopOpen] = React.useState(true)
    const [mobileOpen, setMobileOpen] = React.useState(false)

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < MOBILE_BREAKPOINT) {
                setMobileOpen(false)
            } else {
                setDesktopOpen(true)
            }
        }

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const isOpen = isMobile ? mobileOpen : desktopOpen

    const toggle = () => {
        if (isMobile) {
            setMobileOpen((prev) => !prev)
        } else {
            setDesktopOpen((prev) => !prev)
        }
    }

    const setOpen = (value: boolean) => {
        if (isMobile) {
            setMobileOpen(value)
        } else {
            setDesktopOpen(value)
        }
    }

    return { isOpen, toggle, setOpen, isMobile }
}
