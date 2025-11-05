import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [react(), svgr(), tailwindcss()],
    resolve: {
        alias: {
            "@configs": "/src/configs",
            "@components": "/src/components",
            "@constants": "/src/constants",
            "@contexts": "/src/contexts",
            "@hooks": "/src/hooks",
            "@pages": "/src/pages",
            "@utils": "/src/utils",
            "@assets": "/src/assets",
            "@services": "/src/services",
            "@viewmodel": "/src/viewmodel",
        }
    }
})
