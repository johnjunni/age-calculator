import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>Age &amp; Date Calculators</strong>
          <p className="footer-note">
            Free online tools for age, birthday and date calculations.
            Made for Pakistan 🇵🇰 and the world — always PKR 0.
          </p>
        </div>
        <nav className="footer-nav">
          <Link to="/age-calculator">Age Calculator</Link>
          <Link to="/dob-to-age">DOB to Age</Link>
          <Link to="/birthday-countdown">Birthday Countdown</Link>
          <Link to="/date-difference">Date Difference</Link>
          <Link to="/age-in-days">Age in Days</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Age &amp; Date Calculators. All calculations run in your browser.</span>
      </div>
    </footer>
  );
}