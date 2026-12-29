import { useState } from 'react';
import { Link } from 'react-router-dom';
import { parseDate, todayMidnight, longDate, weekdayName } from '../utils/dateHelpers.js';
import ShareBar from '../components/ShareBar.jsx';
import ResultGrid from '../components/ResultGrid.jsx';
import Faq from '../components/Faq.jsx';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    q: 'What happens if my birthday is today?',
    a: 'The tool detects it and shows a special "Happy Birthday!" message with 0 days remaining.'
  },
  {
    q: 'Does it count the birthday day itself?',
    a: 'The countdown shows full days remaining. If the birthday is tomorrow, it shows 1 day.'
  },
  {
    q: 'How does it handle 29 February birthdays?',
    a: 'In non-leap years the countdown targets 1 March, the standard convention.'
  },
  {
    q: 'Can I share my countdown with friends?',
    a: 'Yes. Use the WhatsApp, Facebook, Twitter or Copy buttons below the result.'
  },
  {
    q: 'Is this countdown free?',
    a: 'Yes — completely free, PKR 0.'
  },
];

export default function BirthdayCountdown() {
  const [dob, setDob] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onSubmit = e => {
    e.preventDefault();
    setError('');
    if (!dob) { setResult(null); return setError('Please enter your date of birth.'); }

    const birth = parseDate(dob);
    const today = todayMidnight();
    if (birth > today) {
      setResult(null);
      return setError('Date of birth cannot be in the future.');
    }

    // Project birth month/day onto this year
    let next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    next.setHours(0, 0, 0, 0);
    if (next < today) {
      next = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }

    const daysLeft = Math.round((next - today) / 86400000);
    const ageTurning = next.getFullYear() - birth.getFullYear();

    // Progress through the current birthday year
    let lastBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (lastBday > today) lastBday.setFullYear(today.getFullYear() - 1);
    const yearLen = (next - lastBday) / 86400000;
    const elapsed = (today - lastBday) / 86400000;
    const progress = Math.max(0, Math.min(100, Math.round((elapsed / yearLen) * 100)));

    setResult({
      daysLeft,
      next,
      ageTurning,
      weekday: weekdayName(next),
      progress,
      isToday: daysLeft === 0,
    });
  };

  const shareText = result
    ? result.isToday
      ? `Happy Birthday to me! I turn ${result.ageTurning} today 🎉`
      : `${result.daysLeft} days until my birthday! I will turn ${result.ageTurning}`
    : '';

  return (
    <section className="page active">
      <Helmet>
        <title>Birthday Countdown - Days Until My Birthday</title>
        <meta name="description" content="Find out how many days are left until your next birthday. Free countdown with weekday, age turning and progress bar." />
        <link rel="canonical" href="https://age-calculator-ten-kohl.vercel.app/#/birthday-countdown" />
      </Helmet>
      <Link to="/" className="back-link">← All tools</Link>
      <h1>Birthday Countdown</h1>
      <p className="lede">
        Find out exactly how many days are left until your next birthday, the weekday
        it falls on, the age you will turn, and how far through your birthday year you are.
      </p>

      <div className="card calc-card">
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="bday-dob">Your Date of Birth</label>
            <input id="bday-dob" type="date" value={dob}
              onChange={e => setDob(e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit">Start Countdown</button>
        </form>

        <div className="result">
          {error && <p className="error">{error}</p>}
          {result && result.isToday && (
            <>
              <div className="result-highlight">
                🎉 <span className="result-big">Happy Birthday!</span> 🎉
              </div>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', margin: 0 }}>
                Today is your birthday — you turn <strong>{result.ageTurning}</strong>.
              </p>
            </>
          )}
          {result && !result.isToday && (
            <>
              <div className="result-highlight">
                <span className="result-big">{result.daysLeft}</span> days until your birthday
              </div>
              <ResultGrid items={[
                { label: 'Next Birthday', value: longDate(result.next) },
                { label: 'You Will Turn', value: result.ageTurning },
                { label: 'Weekday', value: result.weekday },
                { label: 'Birthday Year Done', value: `${result.progress}%` },
              ]} />
              <div className="progress" aria-hidden="true">
                <div className="progress-fill" style={{ width: `${result.progress}%` }} />
              </div>
            </>
          )}
        </div>
      </div>

      <ShareBar text={shareText} />

      <div className="example-card">
        <h3>📘 Example</h3>
        <p>Birthday on <strong>22 November</strong> → today <strong>10 June 2025</strong>:</p>
        <p className="example-result">
          Next birthday: <strong>Saturday, 22 November 2025</strong> ·
          <strong>165 days to go</strong> · you will turn <strong>28</strong>.
        </p>
      </div>

      <h2>About the Birthday Countdown</h2>
      <p>
        The countdown works by projecting your birth month and day onto the current year.
        If that date has already passed, it automatically rolls forward to the next year.
        A progress bar shows how much of your birthday year has gone by.
      </p>
      <p>
        People born on <strong>29 February</strong> will see their countdown land on
        1 March in non-leap years, since that is the closest valid calendar day.
      </p>

      <h2>Frequently Asked Questions</h2>
      <Faq items={faqs} />

      <div className="related">
        <h2>Related Tools</h2>
        <ul>
          <li><Link to="/age-calculator">Age Calculator</Link> — your exact age today.</li>
          <li><Link to="/age-in-days">Age in Days / Hours</Link> — total days lived so far.</li>
          <li><Link to="/date-difference">Date Difference Calculator</Link> — count days between events.</li>
        </ul>
      </div>
    </section>
  );
}