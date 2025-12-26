import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";

// https://vitejs.dev/config/
export default defineConfig({
  base:'./',
  plugins: [uni()],
  server: {
      port: 3000,  // 设置开发服务器端口为3000
      host: '0.0.0.0',  // 允许局域网访问
      open: false,  // 是否自动打开浏览器
      cors: true,  // 启用CORS
  },
  build: {
    outDir: 'dist',
    assetsDir: "assets",
  }
});
