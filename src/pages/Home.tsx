import { FaHome, FaUser, FaFolderOpen, FaEnvelope } from 'react-icons/fa';
import NavCard from '../components/NavCard';
import '../components/NavCard.css';

const navItems = [
  {
    to: '/',
    icon: <FaHome size={64} />,
    title: 'Home',
    description: 'Welcome to my portfolio.'
  },
  {
    to: '/about',
    icon: <FaUser size={64} />,
    title: 'About',
    description: 'Learn more about me.'
  },
  {
    to: '/projects',
    icon: <FaFolderOpen size={64} />,
    title: 'Projects',
    description: 'See my work.'
  },
  {
    to: '/contact',
    icon: <FaEnvelope size={64} />,
    title: 'Contact',
    description: 'Get in touch.'
  },
];

export default function Home() {
  return (
    <>
      <main>
        <div className="nav-card-grid nav-card-grid-large">
          {navItems.map(item => (
            <NavCard key={item.to} {...item} />
          ))}
        </div>
      </main>
    </>
  )
}
