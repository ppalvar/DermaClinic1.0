import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { NavBarProps } from '../../types';

export default function NavBar({ onBookAppointment }: NavBarProps) {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`nav-bar ${scrolled ? 'nav-bar--opaque' : 'nav-bar--transparent'}`}>
      <div className="nav-bar__brand">
        <Link to="/" className="nav-bar__logo">
          <span className="nav-bar__logo-icon">✦</span>
          <span className="nav-bar__logo-text">DermaClinic</span>
        </Link>
      </div>

      <div className="nav-bar__links">
        <a href="#welcome" className="nav-bar__link">About</a>
        <a href="#services" className="nav-bar__link">Services</a>
        <a href="#contact" className="nav-bar__link">Contact</a>
      </div>

      <div className="nav-bar__actions">
        {onBookAppointment && (
          <button className="btn btn--primary" onClick={onBookAppointment}>
            Book Appointment
          </button>
        )}
      </div>
    </nav>
  );
}