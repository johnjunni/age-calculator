import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  parseDate, diffYMD, totalDays, workingDays, fmt
} from '../utils/dateHelpers.js';
import ShareBar from '../components/ShareBar.jsx';
import ResultGrid from '../components/ResultGrid.jsx';
import Faq from '../components/Faq.jsx';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    q: 'Are both start and end dates included in the count?',
    a: 'No. The calculator returns the number of days between the two dates. For an inclusive count, add 1.'
  },
  {
    q: 'Does it count working days?',
    a: 'Yes. It shows Monday-to-Friday days. Public holidays are not deducted.'
  },
  {
    q: 'What if the end date is before the start date?',
    a: 'The calculator automatically swaps the dates and shows the correct positive difference.'
  },
  {
    q: 'Can I use this for calculating my total work experience?',
    a: 'Yes. Enter your joining date and last working day to see your experience in years and months.'
  },
  {
    q: 'Is the date difference tool free?',
    a: 'Yes — completely free, PKR 0, no registration required.'
  },
];

export default function DateDifference() {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onSubmit = e => {
    e.preventDefault();
    setError('');
    if (!start || !end) {
      setResult(null);
      return setError('Please select both a start date and an end date.');
    }

    let s = parseDate(start);
    let en = parseDate(end);
    if (s > en) [s, en] = [en, s];

    const ymd = diffYMD(s, en);
    const td = totalDays(s, en);
    const wd = workingDays(s, en);

    setResult({
      ...ymd,
      td,
      weeks: Math.floor(td / 7),
      remDays: td % 7,
      wd,
      weekend: td - wd,
    });
  };

  const shareText = result
    ? `${result.td} total days (${result.years}y ${result.months}m ${result.days}d) — ${result.wd} working days`
    : '';

  return (
    <section className="page active">
      <Helmet>
        <title>Date Difference Calculator - Days Between Dates</title>
        <meta name="description" content="Calculate days, weeks, months, working days and weekend days between any two dates. Free date difference calculator." />
        <link rel="canonical" href="https://age-calculator-ten-kohl.vercel.app/#/date-difference" />
      </Helmet>
      <Link to="/" className="back-link">← All tools</Link>
      <h1>Date Difference Calculator</h1>
      <p className="lede">
        Measure the gap between any two dates in years, months and days, plus total days,
        weeks, working days and weekend days.
      </p>

      <div className="card calc-card">
        <form onSubmit={onSubmit}>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="diff-start">Start Date</label>
              <input id="diff-start" type="date" value={start}
                onChange={e => setStart(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="diff-end">End Date</label>
              <input id="diff-end" type="date" value={end}
                onChange={e => setEnd(e.target.value)} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit">Calculate Difference</button>
        </form>

        <div className="result">
          {error && <p className="error">{error}</p>}
          {result && (
            <>
              <div className="result-highlight">
                <span className="result-big">{result.years}</span> years
                <span className="result-big">{result.months}</span> months
                <span className="result-big">{result.days}</span> days
              </div>
              <ResultGrid items={[
                { label: 'Total Days', value: fmt(result.td) },
                { label: 'Weeks & Days', value: `${result.weeks}w ${result.remDays}d` },
                { label: 'Working Days', value: fmt(result.wd) },
                { label: 'Weekend Days', value: fmt(result.weekend) },
              ]} />
            </>
          )}
        </div>
      </div>

      <ShareBar text={shareText} />

      <div className="example-card">
        <h3>📘 Example</h3>
        <p><strong>1 January 2025</strong> → <strong>31 March 2025</strong>:</p>
        <p className="example-result">
          <strong>89 total days</strong> · <strong>12 weeks 5 days</strong> ·
          <strong>63 working days</strong> · <strong>26 weekend days</strong>.
        </p>
      </div>

      <h2>About the Date Difference Calculator</h2>
      <p>
        Counting days between two dates sounds simple until you remember that months have
        different lengths and leap years add an extra day. This calculator handles all of that
        automatically and presents the answer in several formats at once.
      </p>
      <p>
        The <strong>working days</strong> figure counts Monday to Friday only and excludes
        weekends — a quick estimate for project timelines and leave planning. Public holidays
        are not excluded.
      </p>

      <h2>Frequently Asked Questions</h2>
      <Faq items={faqs} />

      <div className="related">
        <h2>Related Tools</h2>
        <ul>
          <li><Link to="/age-calculator">Age Calculator</Link> — age between a DOB and a date.</li>
          <li><Link to="/birthday-countdown">Birthday Countdown</Link> — days until your next birthday.</li>
          <li><Link to="/dob-to-age">Date of Birth to Age</Link> — quick one-field conversion.</li>
        </ul>
      </div>
    </section>
  );
}