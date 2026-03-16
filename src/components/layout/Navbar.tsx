import { useState } from 'react';
import { Link } from 'react-router-dom';
import { List, X } from '@phosphor-icons/react';
import './Navbar.css';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='navbar'>
      <Link to='/' className='logo' onClick={() => setIsOpen(false)}>Clap Studio</Link>
      
      <button 
        className='menu-toggle'
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label='Toggle navigation'
      >
        {isOpen ? <X size={32} /> : <List size={32} />}
      </button>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><Link to='/' onClick={() => setIsOpen(false)}>Accueil</Link></li>
        <li><Link to='/services' onClick={() => setIsOpen(false)}>Services</Link></li>
        <li><Link to='/portfolio' onClick={() => setIsOpen(false)}>Réalisations</Link></li>
        <li><Link to='/about' onClick={() => setIsOpen(false)}>À Propos</Link></li>
        <li><Link to='/contact' onClick={() => setIsOpen(false)}>Contact</Link></li>
      </ul>
    </nav>
  );
};
