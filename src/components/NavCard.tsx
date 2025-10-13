import React from 'react';
import { Link } from 'react-router-dom';
import './NavCard.css';

interface NavCardProps {
  to: string;
  image: string;
  title: string;
  description?: string;
}

const NavCard: React.FC<NavCardProps> = ({ to, image, title, description }) => (
  <Link to={to} className="nav-card">
    <img src={image} alt={title} className="nav-card-image" />
    <div className="nav-card-content">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  </Link>
);

export default NavCard;
