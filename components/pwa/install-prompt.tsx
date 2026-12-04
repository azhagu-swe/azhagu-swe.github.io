"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { X, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const emptySubscribe = () => () => {};

function detectIOS(): boolean {
    return (
        /iPad|iPhone|iPod/.test(navigator.userAgent) &&
        !(window as Window & { MSStream?: unknown }).MSStream
    );
}

export function InstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [showPrompt, setShowPrompt] = useState(false);
    const isIOS = useSyncExternalStore(emptySubscribe, detectIOS, () => false);

    useEffect(() => {
        const isStandalone =
            window.matchMedia("(display-mode: standalone)").matches ||
            (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

        if (isStandalone) {
            return;
        }

        const handler = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e as BeforeInstallPromptEvent);
            setTimeout(() => setShowPrompt(true), 3000);
        };

        window.addEventListener("beforeinstallprompt", handler);

        if (isIOS) {
            setTimeout(() => setShowPrompt(true), 5000);
        }

        return () => window.removeEventListener("beforeinstallprompt", handler);
    }, [isIOS]);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === "accepted") {
            setDeferredPrompt(null);
            setShowPrompt(false);
        }
    };

    const handleDismiss = () => {
        setShowPrompt(false);
    };

    if (!showPrompt) return null;

    return (
        <div className="fixed bottom-20 left-4 right-4 z-50 md:left-auto md:bottom-4 md:right-4 md:w-96 transition-all duration-300">
            <div className="bg-background/90 backdrop-blur-md border border-primary/20 p-4 rounded-xl shadow-2xl relative overflow-hidden group">

                {/* Matrix/Scanline Effect Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(transparent_0%,hsla(var(--primary),0.15)_50%,transparent_50%)] bg-[length:100%_4px]" />

                <button
                    onClick={handleDismiss}
                    aria-label="Dismiss install prompt"
                    className="absolute top-2 right-2 inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <X className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-start gap-4 pr-8">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                        <Download className="w-6 h-6 text-primary animate-bounce motion-reduce:animate-none" aria-hidden="true" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg leading-tight mb-1">
                            Install App
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                            {isIOS
                                ? "Install for the best experience. Tap 'Share' then 'Add to Home Screen'."
                                : "Add to your home screen for offline access and a native-like experience."}
                        </p>

                        {isIOS ? (
                            <div className="flex items-center gap-2 text-xs font-mono text-primary/80 bg-primary/5 p-2 rounded">
                                <span>1. Tap <Share2 className="w-3 h-3 inline" /></span>
                                <span>2. Add to Home Screen</span>
                            </div>
                        ) : (
                            <Button
                                onClick={handleInstallClick}
                                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all font-semibold"
                            >
                                Install Now
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
