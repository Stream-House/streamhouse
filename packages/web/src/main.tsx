import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './app/index.css';
import App from '@/app/App.tsx';
import { BrowserRouter } from 'react-router';
import { ThemeProvider } from '@/components/ThemeProvider.tsx';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<BrowserRouter>
			<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
				<App/>
			</ThemeProvider>
		</BrowserRouter>
	</StrictMode>
);
