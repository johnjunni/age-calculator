import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

const links = [
  ['/age-calculator', 'Age Calculator'],
  ['/dob-to-age', 'DOB to Age'],
  ['/birthday-countdown', 'Birthday Countdown'],
  ['/date-difference', 'Date Difference'],
  ['/age-in-days', 'Age in Days'],
];

export default function Header() {
  const { theme, toggle } = useTheme();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">⏳</span>
          <span className="brand-text">Age<em>&amp;</em>Date</span>
        </NavLink>
        <nav className="nav">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => isActive ? 'active' : ''}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button className="icon-btn" onClick={toggle} aria-label="Toggle theme">
          <span className="theme-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>
      </div>
    </header>
  );
}