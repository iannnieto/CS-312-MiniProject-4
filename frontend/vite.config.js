import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// CS-312 MiniProject 4 – Vite config for React frontend.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
