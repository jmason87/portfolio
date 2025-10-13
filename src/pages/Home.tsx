import NavCard from '../components/NavCard';
import '../components/NavCard.css';

const navItems = [
  {
    to: '/',
    image: 'https://via.placeholder.com/100?text=Home',
    title: 'Home',
    description: 'Welcome to my portfolio.'
  },
  {
    to: '/about',
    image: 'https://via.placeholder.com/100?text=About',
    title: 'About',
    description: 'Learn more about me.'
  },
  {
    to: '/projects',
    image: 'https://via.placeholder.com/100?text=Projects',
    title: 'Projects',
    description: 'See my work.'
  },
  {
    to: '/contact',
    image: 'https://via.placeholder.com/100?text=Contact',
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
