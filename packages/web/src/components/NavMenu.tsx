'use client';

import { useIsMobile } from '@/lib/hooks/UseMobile.tsx';
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu';
import { Link } from 'react-router';

function NavMenu() {
	const isMobile: boolean = useIsMobile();

	console.log(isMobile)

	return (
		<NavigationMenu viewport={isMobile}>
			<NavigationMenuList className="flex-wrap">
				<NavigationMenuItem>
					<NavigationMenuLink asChild>
						<Link to="/home" className={navigationMenuTriggerStyle()}>Home</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>
				<NavigationMenuItem>
					<NavigationMenuLink asChild>
						<Link to="/catalogue" className={navigationMenuTriggerStyle()}>Catalogue</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>
				<NavigationMenuItem>
					<NavigationMenuLink asChild>
						<Link to="/about" className={navigationMenuTriggerStyle()}>About</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	);
}

export default NavMenu;