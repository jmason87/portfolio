import { useLocation } from 'react-router-dom';
import { FaHome, FaUser, FaFolderOpen, FaEnvelope } from 'react-icons/fa';
import NavCard from './NavCard';
import './Header.css';

const navItems = [
	{
		to: '/',
		icon: <FaHome size={48} />,
		title: 'Home',
		description: 'Welcome to my portfolio.',
	},
	{
		to: '/about',
		icon: <FaUser size={48} />,
		title: 'About',
		description: 'Learn more about me.',
	},
	{
		to: '/projects',
		icon: <FaFolderOpen size={48} />,
		title: 'Projects',
		description: 'See my work.',
	},
	{
		to: '/contact',
		icon: <FaEnvelope size={48} />,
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
