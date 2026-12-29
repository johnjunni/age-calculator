import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { parseDate, weekdayName, fmt } from '../utils/dateHelpers.js';
import ShareBar from '../components/ShareBar.jsx';
import ResultGrid from '../components/ResultGrid.jsx';
import Faq from '../components/Faq.jsx';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    q: 'How is the total number of days calculated?',
    a: 'The calculator finds the exact number of calendar days between your date of birth and the current moment, accounting for leap years.'
  },
  {
    q: 'Does the counter update in real time?',
    a: 'Yes. The seconds value refreshes every second while you are on this page.'
  },
  {
    q: 'Can I see how many hours I have been alive?',
    a: 'Yes. The result shows total hours, total minutes and total seconds.'
  },
  {
    q: 'Does it account for my time of birth?',
    a: 'No. The calculation starts at midnight on your date of birth. Results are accurate to within 24 hours.'
  },
  {
    q: 'Is this tool free to use?',
    a: 'Yes — completely free, PKR 0, no signup.'
  },
];

export default function AgeInDays() {
  const [dob, setDob] = useState('');
  const [birthDate, setBirthDate] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Live counter: updates every second while a birth date is active
  useEffect(() => {
    if (!birthDate) return;
    const tick = () => {
      const ms = new Date() - birthDate;
      const seconds = Math.floor(ms / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      setResult({
        days, hours, minutes, seconds,
        born: weekdayName(birthDate),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [birthDate]);

  const onSubmit = e => {
    e.preventDefault();
    setError('');
    if (!dob) { setBirthDate(null); setResult(null); return setError('Please enter your date of birth.'); }

    const d = parseDate(dob);
    if (d > new Date()) {
      setBirthDate(null);
      setResult(null);
      return setError('Date of birth cannot be in the future.');
    }
    setBirthDate(d);
  };

  const shareText = result
    ? `I have been alive for ${fmt(result.days)} days (${fmt(result.hours)} hours)!`
    : '';

  return (
    <section className="page active">
      <Helmet>
        <title>Date of Birth to Age Converter - Free Online</title>
        <meta name="description" content="Convert your date of birth to current age instantly. Shows age in years, months, days, weeks and birth weekday." />
        <link rel="canonical" href="https://age-calculator-ten-kohl.vercel.app/#/dob-to-age" />
      </Helmet>
      <Link to="/" className="back-link">← All tools</Link>
      <h1>Age in Days / Hours Calculator</h1>
      <p className="lede">
        See your entire life counted in total days, hours, minutes and seconds.
        The seconds counter updates live.
      </p>

      <div className="card calc-card">
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="days-dob">Date of Birth</label>
            <input id="days-dob" type="date" value={dob}
              onChange={e => setDob(e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit">Show My Life in Numbers</button>
        </form>

        <div className="result">
          {error && <p className="error">{error}</p>}
          {result && (
            <>
              <div className="result-highlight">
                You have been alive for
                <span className="result-big">{fmt(result.days)}</span> days
              </div>
              <ResultGrid items={[
                { label: 'Hours', value: fmt(result.hours) },
                { label: 'Minutes', value: fmt(result.minutes) },
                { label: 'Seconds (live)', value: fmt(result.seconds) },
                { label: 'Born On', value: result.born },
              ]} />
            </>
          )}
        </div>
      </div>

      <ShareBar text={shareText} />

      <div className="example-card">
        <h3>📘 Example</h3>
        <p>DOB <strong>10 October 2001</strong> → on <strong>10 June 2025</strong>:</p>
        <p className="example-result">
          <strong>8,644 days</strong> · <strong>207,456 hours</strong> ·
          <strong>12,447,360 minutes</strong> · born on a <strong>Wednesday</strong>.
        </p>
      </div>

      <h2>About the Age in Days Calculator</h2>
      <p>
        Most people only know their age in years, but the number of days you have lived is a
        much more vivid measure. This tool multiplies out the full span from your date of
        birth to right now and displays it in every major unit.
      </p>
      <p>
        The <strong>seconds counter runs live</strong>, so you can literally watch your life
        ticking upward. The calculation uses your device's own clock.
      </p>

      <h2>Frequently Asked Questions</h2>
      <Faq items={faqs} />

      <div className="related">
        <h2>Related Tools</h2>
        <ul>
          <li><Link to="/age-calculator">Age Calculator</Link> — years, months and days format.</li>
          <li><Link to="/birthday-countdown">Birthday Countdown</Link> — days until your next birthday.</li>
          <li><Link to="/date-difference">Date Difference Calculator</Link> — compare two custom dates.</li>
        </ul>
      </div>
    </section>
  );
}