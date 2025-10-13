import { Link, useLocation } from 'react-router-dom';
import NavCard from './NavCard';
import './Header.css';

const navItems = [
	{
		to: '/',
		image: 'https://via.placeholder.com/100?text=Home',
		title: 'Home',
		description: 'Welcome to my portfolio.',
	},
	{
		to: '/about',
		image: 'https://via.placeholder.com/100?text=About',
		title: 'About',
		description: 'Learn more about me.',
	},
	{
		to: '/projects',
		image: 'https://via.placeholder.com/100?text=Projects',
		title: 'Projects',
		description: 'See my work.',
	},
	{
		to: '/contact',
		image: 'https://via.placeholder.com/100?text=Contact',
		title: 'Contact',
		description: 'Get in touch.',
	},
];

export default function Header() {
	const location = useLocation();
	// Hide nav cards on home page
	if (location.pathname === '/') return null;
	return (
		<header>
			<nav>
				<div className="nav-card-grid nav-card-grid-small">
					{navItems.map(item => (
						<NavCard key={item.to} {...item} />
					))}
				</div>
			</nav>
		</header>
	);
}
