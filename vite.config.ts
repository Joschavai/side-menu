import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from "@originjs/vite-plugin-federation";


// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 8083
  },
  preview: {
    port: 8083
  },
  plugins: [vue(),
  federation({
    name: "side_menu",
    filename: "side-menu-remote.js",
    exposes: {
      "./SideMenu": "./src/SideMenu.vue",
    },
    shared: ["vue"],
  })
  ],
})
