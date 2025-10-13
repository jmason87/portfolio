import React from 'react';
import { Link } from 'react-router-dom';
import './NavCard.css';

interface NavCardProps {
  to: string;
  icon: React.ReactNode;
  title: string;
  description?: string;
}

const NavCard: React.FC<NavCardProps> = ({ to, icon, title, description }) => (
  <Link to={to} className="nav-card">
    <div className="nav-card-icon">{icon}</div>
    <div className="nav-card-content">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  </Link>
);

export default NavCard;
