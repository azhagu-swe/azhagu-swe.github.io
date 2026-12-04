"use client";

import { useEffect } from "react";

export function PwaRegister() {
    useEffect(() => {
        if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
            return;
        }

        // Prevent offline caching from hijacking localhost during `next dev`
        if (process.env.NODE_ENV !== "production") {
            navigator.serviceWorker
                .getRegistrations()
                .then((registrations) =>
                    Promise.all(registrations.map((reg) => reg.unregister()))
                )
                .catch(() => {});
            return;
        }

        let refreshing = false;
        const hadController = Boolean(navigator.serviceWorker.controller);

        const handleControllerChange = () => {
            if (!hadController || refreshing) return;
            const activeTag = document.activeElement?.tagName;
            if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
            refreshing = true;
            window.location.reload();
        };

        navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

        let registrationRef: ServiceWorkerRegistration | undefined;

        const register = async () => {
            try {
                const registration = await navigator.serviceWorker.register("/sw.js", {
                    updateViaCache: "none",
                });
                registrationRef = registration;
                registration.update().catch(() => {});

                registration.addEventListener("updatefound", () => {
                    const installing = registration.installing;
                    if (!installing) return;
                    installing.addEventListener("statechange", () => {
                        if (installing.state === "installed" && navigator.serviceWorker.controller) {
                            installing.postMessage({ type: "SKIP_WAITING" });
                        }
                    });
                });
            } catch {
                // Ignore SW registration errors on unsupported origins
            }
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                registrationRef?.update().catch(() => {});
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        if (document.readyState === "complete") {
            register();
        } else {
            window.addEventListener("load", register, { once: true });
        }

        return () => {
            navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            window.removeEventListener("load", register);
        };
    }, []);

    return null;
}
