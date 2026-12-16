import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { VitePWA } from "vite-plugin-pwa";
import { THEME_BG } from "./scripts/theme-defaults.ts";

// https://vite.dev/config/
export default defineConfig({
    base: "/",
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes("node_modules/svelte/")) {
                        return "svelte";
                    }
                    if (id.includes("node_modules/phosphor-svelte/")) {
                        return "icons";
                    }
                },
            },
        },
    },
    plugins: [
        svelte(),
        VitePWA({
            registerType: "autoUpdate",
            includeAssets: [
                "favicon.ico",
                "icon.svg",
                "apple-touch-icon-180x180.png",
                "og-512x512.png",
                "THIRD-PARTY-NOTICES.txt",
            ],
            manifest: {
                name: "Backpack Planner",
                short_name: "BP Planner",
                description: "Plan your backpack before you spend a crystal. An unofficial build planner for the mobile game Run! Goddess: level its three Backpack Tech trees, see what they cost in Tech Crystals, compare builds, and share them by link or image.",
                start_url: ".",
                display: "standalone",
                background_color: THEME_BG,
                theme_color: THEME_BG,
                icons: [
                    {
                        src: "pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "maskable-icon-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
            },
        }),
    ],
});
