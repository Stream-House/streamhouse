import { type ConfigEnv, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { loadEnv } from 'vite';

// https://vite.dev/config/
export default ({ mode }: ConfigEnv) => {
	const env = loadEnv(mode, process.cwd());
	console.log(mode);
	return defineConfig({
		plugins: [react(), tailwindcss()],
		resolve: {
			alias: {
				'@': path.resolve(__dirname, './src')
			}
		},
		server: {
			host: true,
			port: 5173,
			strictPort: false,
			watch: {
				ignored: ['**/packages/app/**']
			}
		},
		define: {
			__PLATFORM__: JSON.stringify(env.VITE_PLATFORM),
		}
	});
};