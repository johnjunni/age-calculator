import { Link } from 'react-router-dom';
import Faq from '../components/Faq.jsx';
import { Helmet } from 'react-helmet-async';

const tools = [
  {
    to: '/age-calculator', icon: '🎂', title: 'Age Calculator',
    desc: 'Find your exact age in years, months and days — as on today or any other date.'
  },
  {
    to: '/dob-to-age', icon: '🗓️', title: 'Date of Birth to Age',
    desc: 'Enter your date of birth and instantly convert it into your current age.'
  },
  {
    to: '/birthday-countdown', icon: '🎉', title: 'Birthday Countdown',
    desc: 'See exactly how many days are left until your next birthday celebration.'
  },
  {
    to: '/date-difference', icon: '📅', title: 'Date Difference Calculator',
    desc: 'Count the days, weeks, months and working days between any two dates.'
  },
  {
    to: '/age-in-days', icon: '⏱️', title: 'Age in Days / Hours',
    desc: 'Your life so far in total days, hours, minutes and live seconds.'
  },
];

const features = [
  {
    icon: '⚡', title: 'Instant Results',
    desc: 'Every calculator runs directly in your browser. No loading spinner, no waiting.'
  },
  {
    icon: '🔒', title: '100% Private',
    desc: 'Your date of birth never leaves your device. Nothing is uploaded or stored.'
  },
  {
    icon: '🎯', title: 'Day-Accurate',
    desc: 'Proper calendar maths with leap years and varying month lengths.'
  },
  {
    icon: '📱', title: 'Mobile Friendly',
    desc: 'Designed for phones first. Clean and readable on every screen size.'
  },
];

const faqs = [
  {
    q: 'Is this age calculator free to use?',
    a: 'Yes. All five calculators are 100% free. There is no signup, no hidden charges — the cost is literally PKR 0.'
  },
  {
    q: 'How accurate is the age calculator?',
    a: 'The calculator is accurate to the exact day. It uses real calendar months including leap years.'
  },
  {
    q: 'Can I calculate my age on a past or future date?',
    a: 'Yes. The Age Calculator has an "Age as on date" field for any past or future date.'
  },
  {
    q: 'Do these tools work on mobile phones?',
    a: 'Yes. The website is fully responsive and works on Android, iPhone, tablets and desktop.'
  },
  {
    q: 'Is my personal data safe?',
    a: 'Absolutely. Every calculation runs inside your own browser. No date of birth is ever uploaded.'
  },
  {
    q: 'Why does my age change on my birthday and not on New Year?',
    a: 'Age is based on the day and month of your birth, not the calendar year.'
  },
];

export default function Home() {
  return (
    <section className="page active">
      <Helmet>
        <title>Age &amp; Date Calculators - Free Online Tools</title>
        <meta name="description" content="Calculate your age, birthday countdown, date differences, and more with our free online tools. Fast, accurate, and easy to use." />
        <link rel="canonical" href="https://age-calculator-ten-kohl.vercel.app/" />
      </Helmet>
      <div className="hero">
        <span className="pill">🇵🇰 Free for Pakistan &amp; worldwide · PKR 0</span>
        <h1>Age &amp; Date Calculators</h1>
        <p className="lede">
          Five simple, fast and accurate tools to calculate your age, count down to your
          next birthday, measure the difference between two dates, and see your age in
          days, hours and even seconds.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/age-calculator">Calculate My Age</Link>
          <Link className="btn btn-ghost" to="/date-difference">Compare Two Dates</Link>
        </div>
      </div>

      <h2 className="section-title">All Tools</h2>
      <div className="tool-grid">
        {tools.map(t => (
          <Link key={t.to} to={t.to} className="tool-card">
            <span className="tool-icon">{t.icon}</span>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <span className="tool-cta">Open tool →</span>
          </Link>
        ))}
      </div>

      <h2 className="section-title">Why You'll Love These Tools</h2>
      <div className="feature-grid">
        {features.map((f, i) => (
          <div key={i} className="feature">
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="note-card">
        <h3>💚 Always Free — PKR 0</h3>
        <p>
          There is no premium plan, no trial and no payment gateway. Every tool is
          completely free for users in Pakistan and around the world — <strong>PKR 0</strong>
          forever.
        </p>
      </div>

      <h2 className="section-title">Frequently Asked Questions</h2>
      <Faq items={faqs} />
    </section>
  );
}