import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// 引入 cesium 插件
import cesium from 'vite-plugin-cesium'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(), // 注册 cesium 插件
    cesium()],
})
