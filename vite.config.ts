import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 如果你部署到 https://<USERNAME>.github.io/<REPO>/，base 需要设置为 '/<REPO>/'
  // 例如你的仓库叫 ChenRu，这里就填 '/ChenRu/'
  // 如果是直接部署在根域名，则保持 '/'
  base: './', 
})