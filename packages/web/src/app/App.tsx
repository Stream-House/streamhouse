import { Routes, Route, Link } from 'react-router';
import WebHome from '@/app/Pages/Web/Home';
import AppHome from '@/app/Pages/App/Home';
import { isWeb } from '@/lib/utils.ts';
import NavMenu from '@/components/NavMenu.tsx';
import { Diamond } from 'lucide-react';

function App() {
	return (
		<div className="min-h-screen flex flex-col">
			{/* NavBar */}
			<nav className="p-4 flex justify-between items-center backdrop-blur-md bg-primary/4 sticky top-0 z-50">
				<Link to="/" className="px-4 py-2 transition-transform duration-500 ease-in-out hover:rotate-90">
					<Diamond size={38} className='text-primary'/>
				</Link>
				<div>
					<NavMenu/>
				</div>
			</nav>

			<main className="flex-1 flex justify-center items-start p-8 pt-12">
				<Routes>
					{isWeb() && (
						<Route path="/" element={<WebHome />} />
					)}
					{!isWeb() && (
						<Route path="/" element={<AppHome />} />
					)}
				</Routes>
			</main>
		</div>
	);
}

export default App;
