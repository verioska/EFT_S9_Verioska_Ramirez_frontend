import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react({ babel: { plugins: process.env.COVERAGE === 'true' ? ['istanbul'] : [] } })], server: { proxy: { '/api': 'http://localhost:3001', '/graphql': 'http://localhost:3001' } } });
